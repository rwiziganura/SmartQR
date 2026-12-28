"""Browser checks for pages and tools. Run while `npm run preview -- --port 4173` is up."""
import io, json, zipfile, sys
from playwright.sync_api import sync_playwright
B = 'http://localhost:4173'
results, errors, external = [], [], []
def check(name, ok): results.append((name, bool(ok))); print('PASS' if ok else 'FAIL', name)

with sync_playwright() as p:
    br = p.chromium.launch(args=['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'])
    ctx = br.new_context(viewport={'width': 390, 'height': 800}, permissions=['camera'])
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: m.type == 'error' and errors.append(m.text))
    pg.on('request', lambda r: not r.url.startswith((B, 'data:', 'blob:')) and external.append(r.url))

    seen, queue, broken, wide = set(), ['/'], [], []
    while queue:
        path = queue.pop()
        if path in seen: continue
        seen.add(path)
        pg.goto(B + path); pg.wait_for_selector('h1')
        if pg.locator('h1').inner_text() == 'Page not found': broken.append(path)
        if pg.evaluate('document.documentElement.scrollWidth') > 390: wide.append(path)
        queue += [h.split('#')[0] for h in pg.eval_on_selector_all('a[href^="/"]', 'a => a.map(x => x.getAttribute("href"))')]
    check(f'{len(seen)} linked pages load, none broken {broken}', not broken)
    check(f'no sideways scroll on mobile {wide}', not wide)

    pg.goto(B + '/generator/url'); pg.get_by_role('textbox', name='Website address').fill('example.com/tools')
    with pg.expect_download() as d: pg.get_by_role('button', name='PNG', exact=True).click()
    d.value.save_as('/tmp/code.png')

    pg.goto(B + '/tools/decoder'); pg.locator('input[type=file]').set_input_files('/tmp/code.png')
    pg.wait_for_selector('pre'); check('decoder reads the code', pg.locator('pre').inner_text() == 'https://example.com/tools')

    pg.goto(B + '/tools/quality-checker'); pg.locator('input[type=file]').set_input_files('/tmp/code.png')
    pg.wait_for_selector('text=Readable'); body = pg.locator('main').inner_text()
    print('   ', ' | '.join(l for l in body.splitlines() if l.startswith(('Passed', 'Warning', 'Failed'))))
    check('quality checker passes a clean code', 'Failed:' not in body and 'Warning:' not in body)

    pg.goto(B + '/tools/stress-tester'); pg.locator('input[type=file]').set_input_files('/tmp/code.png')
    pg.wait_for_selector('text=Still decodes'); check('stress tester decodes the original', True)
    pg.get_by_label('Blur (px)').fill('12'); pg.get_by_label('Resolution (%)').fill('5')
    pg.wait_for_selector('text=No longer decodes'); check('stress tester reports failure when damaged', True)

    pg.goto(B + '/tools/scanner'); pg.get_by_role('button', name='Start camera').click()
    pg.wait_for_selector('video'); pg.wait_for_timeout(800); pg.get_by_role('button', name='Stop camera').click()
    check('scanner starts and stops with a test camera', pg.locator('video').count() == 0)

    pg.goto(B + '/tools/batch-generator'); pg.get_by_label('One item per line').fill('example.com/a\nnot a link\nexample.com/b')
    check('batch shows the invalid row', pg.locator('text=Row 2: Not a valid web address').count() == 1)
    with pg.expect_download() as d: pg.get_by_role('button', name='Download 2 codes').click()
    d.value.save_as('/tmp/batch.zip'); names = zipfile.ZipFile('/tmp/batch.zip').namelist()
    check('batch ZIP has 2 codes and a report', sorted(names) == ['qr-001.png', 'qr-003.png', 'report.csv'])

    pg.goto(B + '/templates'); pg.wait_for_selector('text=Use template'); links = pg.get_by_role('link', name='Use template').count()
    ok = 0
    for i in range(links):
        pg.goto(B + '/templates'); pg.get_by_role('link', name='Use template').nth(i).click(); pg.wait_for_selector('h1:has-text("Print Studio")'); ok += 1
    check(f'{ok} templates open in Print Studio', ok == 9)
    pg.goto(B + '/print-studio?template=wifi')
    pg.get_by_label('Network name (SSID)').fill('Guest'); pg.locator('input[type=password]').fill('welcome123')
    pg.wait_for_selector('img[alt="Sign QR code"]'); pg.get_by_label('Signs per page').select_option('4'); pg.get_by_label('Paper').select_option('letter')
    with pg.expect_download() as d: pg.get_by_role('button', name='Download PDF').click()
    d.value.save_as('/tmp/sign.pdf'); check('Print Studio makes a PDF', open('/tmp/sign.pdf', 'rb').read(4) == b'%PDF')

    pg.goto(B + '/generator/wifi')
    pg.get_by_role('textbox', name='Network name (SSID)').fill('HomeNet'); pg.locator('input[type=password]').fill('topsecret99')
    pg.get_by_role('button', name='Save to project').click()
    stored = pg.evaluate('localStorage.getItem("smartqr.projects")')
    check('project saved without the WiFi password', 'HomeNet' in stored and 'topsecret99' not in stored)
    pg.goto(B + '/projects')
    with pg.expect_download() as d: pg.get_by_role('button', name='Export all').click()
    d.value.save_as('/tmp/projects.json'); data = json.load(open('/tmp/projects.json'))
    check('export is version 1', data['version'] == 1)
    pg.locator('input[type=file]').set_input_files('/tmp/projects.json'); pg.wait_for_selector('text=Imported 1 project')
    check('import works', True)
    pg.locator('input[type=file]').set_input_files({'name': 'x.json', 'mimeType': 'application/json', 'buffer': b'{"app":"other"}'})
    pg.wait_for_selector('text=not a SmartQR'); check('bad import is rejected', True)
    pg.get_by_role('link', name='Edit').first.click()
    check('edit reloads the saved form', pg.get_by_role('textbox', name='Network name (SSID)').input_value() == 'HomeNet')

    check('no third-party requests (so no ads or trackers)', not external)
    check(f'no console errors {errors[:3]}', not errors)
    br.close()
sys.exit(0 if all(o for _, o in results) else 1)
