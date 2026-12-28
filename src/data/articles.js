// Draft articles. A person must read, check and add their own examples before publishing.
export const ARTICLES = [
  {
    slug: 'how-qr-codes-work', title: 'How QR codes and error correction work', tool: ['/generator/url', 'Make a website QR code'],
    description: 'What the squares in a QR code do, and how a damaged code can still be read.',
    sections: [
      ['A grid that stores data', ['A QR code is a grid of small squares called modules. Dark and light modules represent bits. A phone camera finds the grid, straightens it and reads the bits back into text, such as a web address or WiFi settings.', 'The three large squares in the corners are finder patterns. They show the reader where the code is and which way up it is, which is why a code can be scanned sideways. The blank border around the code, called the quiet zone, separates it from its surroundings.']],
      ['Why longer content looks busier', ['QR codes come in 40 sizes, called versions. Version 1 is 21 by 21 modules and each step adds 4 modules per side. More content needs a higher version. If you print a dense code at the same width, every module gets smaller and harder for a camera to see.', 'Example: a short address such as example.com/menu gives a much simpler code than the same address followed by a long string of tracking parameters.']],
      ['Error correction', ['Extra data lets a reader rebuild parts that are dirty, scratched or covered. There are four levels: L recovers about 7 percent, M about 15, Q about 25 and H about 30.', 'Higher levels make the code denser. M suits most screens and clean prints. H is useful with a logo, but a logo still takes away part of that safety margin, so test the result.']],
    ],
  },
  {
    slug: 'wifi-qr-code', title: 'How to make a WiFi QR code', tool: ['/generator/wifi', 'Make a WiFi QR code'],
    description: 'Let guests join your network by scanning, and avoid the usual mistakes.',
    sections: [
      ['What you need', ['You need the network name exactly as it appears, the password and the security type. Most home routers use WPA2 or WPA3, which both fall under the WPA choice. Check the label on the router or its settings page if you are unsure.']],
      ['Steps', ['Open the WiFi generator, type the network name, choose the security type and enter the password. Tick the hidden network box only if your router does not broadcast its name. Then download the code, or use the Print Studio to put it on a guest card.', 'For example, a small guest house could print one card per room with the heading Free WiFi and the instruction Scan to connect.']],
      ['If it does not connect', ['Names and passwords are case sensitive, so check capitals. If you changed the password, make a new code because the old one still holds the old password. Very old phones may not join from the camera app and will need the password typed.']],
      ['Think about who can see it', ['Anyone who can scan the code can read the password. Do not post it where passers-by can photograph it. A separate guest network keeps visitors away from your own devices.']],
    ],
  },
  {
    slug: 'static-vs-dynamic', title: 'Static and dynamic QR codes', tool: ['/generator/url', 'Make a static code'],
    description: 'The difference, the trade-offs and which one to choose.',
    sections: [
      ['Static codes', ['A static code contains the information itself. It needs no account and no service in the middle. It cannot be changed after printing. It keeps working as long as the destination does.']],
      ['Dynamic codes', ['A dynamic code contains a short link run by a provider, which forwards the visitor to the real destination. The owner can change that destination later and may see scan counts. The code depends on the provider: if the service stops or a subscription ends, printed codes can stop working.']],
      ['Which to choose', ['Use static for WiFi, contact cards and links that will not move. Consider dynamic for large print runs where the destination may change. A middle option is a static code pointing to a page on your own domain, which you can update or redirect yourself.', 'SmartQR currently makes static codes only.']],
    ],
  },
  {
    slug: 'test-before-printing', title: 'How to test a QR code before printing', tool: ['/tools/quality-checker', 'Check a code image'],
    description: 'A short routine that catches problems before you pay for printing.',
    sections: [
      ['Check the file', ['Run the image through the quality checker. It reports whether the code reads, its contrast, margin and resolution. The stress tester then shows how much blur or tilt it can take.']],
      ['Check a real print', ['Print one copy at final size on the final material. Scan it with at least two phones, ideally one Android and one iPhone, from the distance people will really stand. Try it in dim light and under glare.']],
      ['Check the destination', ['Do not stop when the phone shows a link. Open it. Confirm the page loads on mobile data, not only on your own WiFi, and that a shared file does not ask strangers to sign in.']],
    ],
  },
  {
    slug: 'print-qr-codes', title: 'How to print a QR code so it scans', tool: ['/print-studio', 'Open the Print Studio'],
    description: 'Size, contrast, margins and file formats for reliable printed codes.',
    sections: [
      ['Size', ['A common rule of thumb is that the code should be at least one tenth as wide as the scanning distance. A code read from 30 cm would be about 3 cm wide, and one read from 2 metres about 20 cm. Dense codes need more room.']],
      ['Contrast and margin', ['Dark on a light background is the safest. Pale colors and busy photo backgrounds cause failures. Leave a blank border of four modules on every side, and do not let text or frames run into it.']],
      ['File format', ['SVG scales to any size without blurring, so give it to a print shop when possible. A PNG works if it has enough pixels. Avoid enlarging a small screenshot. Glossy lamination can reflect light into the camera, so matte is often easier to scan.']],
    ],
  },
  {
    slug: 'scan-safely', title: 'How to scan a QR code safely', tool: ['/tools/decoder', 'Read a code before opening it'],
    description: 'Spot tampered codes and suspicious links.',
    sections: [
      ['A code is only a message', ['You cannot tell where a code leads by looking at it. Treat it like a link from a stranger: read the address first, then decide.']],
      ['Warning signs', ['Be careful with a sticker placed over another code, especially on parking meters or payment signs. Look for misspelled domains, addresses made of numbers, and pages that urgently ask for a password or card details.']],
      ['What to do', ['Use a scanner or decoder that shows the content before opening it. If a code asks you to pay, go to the company website yourself. If you already entered details on a suspicious page, change that password and contact your bank. A link using HTTPS is encrypted, but that does not make the site honest.']],
    ],
  },
]
