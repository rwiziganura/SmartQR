"""Fills every generator in a real browser, downloads the PNG and saves what should be inside it."""
import json, sys, struct, zlib
from playwright.sync_api import sync_playwright

BASE = 'http://localhost:4173'
CASES = {
    'url': {'Website address': 'example.com'},
    'wifi': {'Network name (SSID)': 'Cafe;Guest', 'Password': 'pa:ss,word'},
    'whatsapp': {'Country code': '+1', 'Phone number (without country code)': '555 123 4567', 'Message (optional)': 'Hi'},
    'vcard': {'Full name': 'Zoë Doe', 'Phone': '+15551234567', 'Email': 'z@example.com'},
    'email': {'Recipient email': 'hello@example.com', 'Subject': 'Hello'},
    'social': {'Profile link': 'instagram.com/yourname'},
    'location': {'Latitude, longitude': '40.7580, -73.9855'},
    'file': {'Public file link': 'example.com/menu.pdf'},
}
import os
os.makedirs('/tmp/out', exist_ok=True)
out, errors = {}, []
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(permissions=['clipboard-read', 'clipboard-write'], viewport={'width': 390, 'height': 800})
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: m.type == 'error' and errors.append(m.text))
    for kind, fields in CASES.items():
        pg.goto(f'{BASE}/generator/{kind}')
        for label, value in fields.items():
            pg.get_by_role('textbox', name=label, exact=True).fill(value) if label != 'Password' else pg.locator('input[type=password]').fill(value)
        for ext in ('PNG', 'SVG', 'PDF'):
            with pg.expect_download() as d:
                pg.get_by_role('button', name=ext, exact=True).click()
            d.value.save_as(f'/tmp/out/{kind}.{ext.lower()}')
        pg.get_by_role('button', name='Copy content').click()
        out[kind] = pg.evaluate('navigator.clipboard.readText()')
        assert pg.evaluate('document.documentElement.scrollWidth') <= 390, f'{kind} overflows on mobile'
    # styled code with a logo must still decode
    pg.goto(f'{BASE}/generator/url')
    pg.get_by_role('textbox', name='Website address').fill('example.com/styled')
    pg.get_by_text('Customize design').click()
    pg.get_by_label('Dot style').select_option('rounded')
    pg.get_by_label('Corner style').select_option('extra-rounded')
    pg.locator('input[type=file]').set_input_files({'name':'logo.png','mimeType':'image/png','buffer':__import__('base64').b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M/wHwAEBQIAX8jx0gAAAABJRU5ErkJggg==')})
    pg.wait_for_selector('svg image')
    with pg.expect_download() as d:
        pg.get_by_role('button', name='PNG', exact=True).click()
    d.value.save_as('/tmp/out/styled.png')
    out['styled'] = 'https://example.com/styled'
    pg.screenshot(path='/tmp/gen.png', full_page=True)
    pg.goto(BASE); pg.screenshot(path='/tmp/home.png', full_page=True)
    pg.set_viewport_size({'width': 1200, 'height': 900})
    pg.goto(f'{BASE}/generator/wifi')
    pg.get_by_role('textbox', name='Network name (SSID)').fill('Guest'); pg.locator('input[type=password]').fill('welcome123')
    pg.screenshot(path='/tmp/smartqr-preview.png')
    b.close()
json.dump(out, open('/tmp/out/expected.json', 'w'))
print('console errors:', errors)
