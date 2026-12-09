# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\flipkart\flipkart-endtoend.spec.ts >> Flipkart login and product search >> Search products, add available products and verify cart
- Location: tests\ui\flipkart\flipkart-endtoend.spec.ts:83:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('5G', { exact: true }).first()
Expected: visible
Timeout: 20000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('5G', { exact: true }).first() with timeout 20000ms
  - waiting for getByText('5G', { exact: true }).first()

```

```yaml
- link "Flipkart":
  - /url: /
  - img "Flipkart"
- link "Explore Plus":
  - /url: /plus
  - text: Explore Plus
  - img
- textbox "Search for products, brands and more": iPhone
- button:
  - img
- link "Login":
  - /url: /login?ret=%2Fsearch%3Fq%3DiPhone%26otracker%3Dsearch%26otracker1%3Dsearch%26marketplace%3DFLIPKART%26as-show%3Doff%26as%3Doff
- link "Become a Seller":
  - /url: https://seller.flipkart.com/sell-online/?utm_source=fkwebsite&utm_medium=websitedirect
- text: More
- img
- link "Cart":
  - /url: /viewcart?exploreMode=true&preference=FLIPKART
  - img
  - text: Cart
- text: Electronics
- img
- text: TVs & Appliances
- img
- text: Men
- img
- text: Women
- img
- text: Baby & Kids
- img
- text: Home & Furniture
- img
- text: Sports, Books & More
- img
- link "Flights":
  - /url: /travel/flights?otracker=nmenu_Flights
- link "Offer Zone":
  - /url: /offers-list/top-deals?screen=dynamic&pk=themeViews%3DDT-OMU-A2%3ADT-OMU~widgetType%3DdealCard~contentType%3Dneo&otracker=nmenu_offer-zone
- text: Filters CATEGORIES
- img
- link "Mobiles & Accessories":
  - /url: /mobiles-accessories/pr?sid=tyy&q=iPhone&otracker=categorytree
- img
- link "Mobiles":
  - /url: /mobiles/pr?sid=tyy,4io&q=iPhone&otracker=categorytree
- text: Network Type
- img
- text: Internal Storage
- img
- text: Ram
- img
- text: 1 GB and Below Price . . . . . .
- combobox:
  - option "Min" [selected]
  - option "₹10000"
  - option "₹15000"
  - option "₹20000"
  - option "₹30000"
- text: to
- combobox:
  - option "₹10000"
  - option "₹15000"
  - option "₹20000"
  - option "₹30000"
  - option "₹30000+" [selected]
- text: Screen Size
- img
- text: Battery Capacity
- img
- text: Processor Brand
- img
- text: Type
- img
- text: Operating System
- img
- text: Sim Type
- img
- text: Speciality
- img
- text: Clock Speed
- img
- text: Resolution Type
- img
- text: Primary Camera
- img
- img
- text: "? Discount"
- img
- text: 50% or more 40% or more 30% or more 20% or more 10% or more Customer Ratings
- img
- text: Offers
- img
- text: Buy More, Save More Special Price Brand
- img
- text: Apple Country Of Origin
- img
- text: Secondary Camera
- img
- text: Number of Cores
- img
- text: Features
- img
- text: Availability
- img
- text: GST Invoice Available
- img
- link "Need help? Help me decide Buying Guide":
  - /url: /buying-guide/mobiles?sid=tyy,4io&otracker=bg_from_browse_lhs
  - text: Need help? Help me decide
  - img
  - img "Buying Guide"
- link "Home":
  - /url: /
- img
- link "Mobiles & Accessories":
  - /url: /mobiles-accessories/pr?sid=tyy&marketplace=FLIPKART
- img
- link "Mobiles":
  - /url: /mobiles/pr?sid=tyy,4io&marketplace=FLIPKART
- text: Showing 1 – 24 of 429 results for "iPhone" Sort By Relevance Popularity Price -- Low to High Price -- High to Low Newest First
- link "Bestseller Apple iPhone 17 (Black, 256 GB) Add to Compare Apple iPhone 17 (Black, 256 GB) 4.6 52,467 Ratings & 3,597 Reviews • 256 GB ROM • 16.0 cm (6.3 inch) Super Retina XDR Display • 48MP + 48MP | 18MP Front Camera • A19 Chip, 6 Core Processor Processor • Apple One (1) Year Limited Warranty ₹93,100 ₹99,900 6% off Upto ₹70,150 Off on Exchange Bank Offer":
  - /url: /apple-iphone-17-black-256-gb/p/itmc61b40459dd98?pid=MOBHQV9YCUG4ZQZK&lid=LSTMOBHQV9YCUG4ZQZKUTWGGY&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&spotlightTagId=default_BestsellerId_tyy%2F4io&srno=s_1_1&otracker=search&otracker1=search&fm=Search&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBHQV9YCUG4ZQZK.SEARCH&ppt=sp&ppn=sp&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - text: Bestseller
  - img "Apple iPhone 17 (Black, 256 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 17 (Black, 256 GB) 4.6
  - img
  - text: 52,467 Ratings & 3,597 Reviews
  - list:
    - listitem: • 256 GB ROM
    - listitem: • 16.0 cm (6.3 inch) Super Retina XDR Display
    - listitem: • 48MP + 48MP | 18MP Front Camera
    - listitem: • A19 Chip, 6 Core Processor Processor
    - listitem: • Apple One (1) Year Limited Warranty
  - text: ₹93,100 ₹99,900 6% off
  - img
  - text: Upto ₹70,150 Off on Exchange Bank Offer
- link "Bestseller Apple iPhone 17 (Lavender, 256 GB) Add to Compare Apple iPhone 17 (Lavender, 256 GB) 4.6 52,467 Ratings & 3,597 Reviews • 256 GB ROM • 16.0 cm (6.3 inch) Super Retina XDR Display • 48MP + 48MP | 18MP Front Camera • A19 Chip, 6 Core Processor Processor • Apple One (1) Year Limited Warranty ₹93,100 ₹99,900 6% off Upto ₹70,150 Off on Exchange Bank Offer":
  - /url: /apple-iphone-17-lavender-256-gb/p/itm5c650337c09ee?pid=MOBHQV9YDG7CGRAM&lid=LSTMOBHQV9YDG7CGRAMOQWOKL&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&spotlightTagId=default_BestsellerId_tyy%2F4io&srno=s_1_2&otracker=search&otracker1=search&fm=Search&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBHQV9YDG7CGRAM.SEARCH&ppt=sp&ppn=sp&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - text: Bestseller
  - img "Apple iPhone 17 (Lavender, 256 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 17 (Lavender, 256 GB) 4.6
  - img
  - text: 52,467 Ratings & 3,597 Reviews
  - list:
    - listitem: • 256 GB ROM
    - listitem: • 16.0 cm (6.3 inch) Super Retina XDR Display
    - listitem: • 48MP + 48MP | 18MP Front Camera
    - listitem: • A19 Chip, 6 Core Processor Processor
    - listitem: • Apple One (1) Year Limited Warranty
  - text: ₹93,100 ₹99,900 6% off
  - img
  - text: Upto ₹70,150 Off on Exchange Bank Offer
- link "Apple iPhone 17 (Mist Blue, 256 GB) Add to Compare Apple iPhone 17 (Mist Blue, 256 GB) 4.6 52,467 Ratings & 3,597 Reviews • 256 GB ROM • 16.0 cm (6.3 inch) Super Retina XDR Display • 48MP + 48MP | 18MP Front Camera • A19 Chip, 6 Core Processor Processor • Apple One (1) Year Limited Warranty ₹93,100 ₹99,900 6% off Upto ₹70,150 Off on Exchange Bank Offer":
  - /url: /apple-iphone-17-mist-blue-256-gb/p/itmfd8c16e287599?pid=MOBHQV9YNVS7PXHH&lid=LSTMOBHQV9YNVS7PXHHYQWZJ4&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_3&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBHQV9YNVS7PXHH.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 17 (Mist Blue, 256 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 17 (Mist Blue, 256 GB) 4.6
  - img
  - text: 52,467 Ratings & 3,597 Reviews
  - list:
    - listitem: • 256 GB ROM
    - listitem: • 16.0 cm (6.3 inch) Super Retina XDR Display
    - listitem: • 48MP + 48MP | 18MP Front Camera
    - listitem: • A19 Chip, 6 Core Processor Processor
    - listitem: • Apple One (1) Year Limited Warranty
  - text: ₹93,100 ₹99,900 6% off
  - img
  - text: Upto ₹70,150 Off on Exchange Bank Offer
- link "Apple iPhone 17 (Sage, 256 GB) Add to Compare Apple iPhone 17 (Sage, 256 GB) 4.6 52,467 Ratings & 3,597 Reviews • 256 GB ROM • 16.0 cm (6.3 inch) Super Retina XDR Display • 48MP + 48MP | 18MP Front Camera • A19 Chip, 6 Core Processor Processor • Apple One (1) Year Limited Warranty ₹93,100 ₹99,900 6% off Upto ₹70,150 Off on Exchange Bank Offer":
  - /url: /apple-iphone-17-sage-256-gb/p/itm410e85a5f1745?pid=MOBHQV9YZPQXFFGM&lid=LSTMOBHQV9YZPQXFFGMNN24WH&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_4&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBHQV9YZPQXFFGM.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 17 (Sage, 256 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 17 (Sage, 256 GB) 4.6
  - img
  - text: 52,467 Ratings & 3,597 Reviews
  - list:
    - listitem: • 256 GB ROM
    - listitem: • 16.0 cm (6.3 inch) Super Retina XDR Display
    - listitem: • 48MP + 48MP | 18MP Front Camera
    - listitem: • A19 Chip, 6 Core Processor Processor
    - listitem: • Apple One (1) Year Limited Warranty
  - text: ₹93,100 ₹99,900 6% off
  - img
  - text: Upto ₹70,150 Off on Exchange Bank Offer
- link "Apple iPhone 15 (Blue, 128 GB) Add to Compare Apple iPhone 15 (Blue, 128 GB) 4.6 2,50,559 Ratings & 10,731 Reviews • 128 GB ROM • 15.49 cm (6.1 inch) Super Retina XDR Display • 48MP + 12MP | 12MP Front Camera • A16 Bionic Chip, 6 Core Processor Processor • 1 year warranty for phone and 1 year warranty for in Box Accessories. ₹67,999 ₹74,900 9% off Lowest Price Live Upto ₹46,750 Off on Exchange":
  - /url: /apple-iphone-15-blue-128-gb/p/itm387c20f1f5347?pid=MOBHQV9YZGYG64U7&lid=LSTMOBHQV9YZGYG64U7WLKZD8&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_5&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBHQV9YZGYG64U7.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 15 (Blue, 128 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 15 (Blue, 128 GB) 4.6
  - img
  - text: 2,50,559 Ratings & 10,731 Reviews
  - list:
    - listitem: • 128 GB ROM
    - listitem: • 15.49 cm (6.1 inch) Super Retina XDR Display
    - listitem: • 48MP + 12MP | 12MP Front Camera
    - listitem: • A16 Bionic Chip, 6 Core Processor Processor
    - listitem: • 1 year warranty for phone and 1 year warranty for in Box Accessories.
  - text: ₹67,999 ₹74,900 9% off
  - img
  - text: Lowest Price Live Upto ₹46,750 Off on Exchange
- link "Apple iPhone 15 (Black, 128 GB) Add to Compare Apple iPhone 15 (Black, 128 GB) 4.6 2,50,559 Ratings & 10,731 Reviews • 128 GB ROM • 15.49 cm (6.1 inch) Super Retina XDR Display • 48MP + 12MP | 12MP Front Camera • A16 Bionic Chip, 6 Core Processor Processor • 1 year warranty for phone and 1 year warranty for in Box Accessories. ₹67,999 ₹74,900 9% off Lowest Price Live Upto ₹46,750 Off on Exchange":
  - /url: /apple-iphone-15-black-128-gb/p/itm3234701b0863a?pid=MOBHQV9YR4CBTD9D&lid=LSTMOBHQV9YR4CBTD9DPLROKI&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&spotlightTagId=default_BestsellerId_tyy%2F4io&srno=s_1_6&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBHQV9YR4CBTD9D.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 15 (Black, 128 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 15 (Black, 128 GB) 4.6
  - img
  - text: 2,50,559 Ratings & 10,731 Reviews
  - list:
    - listitem: • 128 GB ROM
    - listitem: • 15.49 cm (6.1 inch) Super Retina XDR Display
    - listitem: • 48MP + 12MP | 12MP Front Camera
    - listitem: • A16 Bionic Chip, 6 Core Processor Processor
    - listitem: • 1 year warranty for phone and 1 year warranty for in Box Accessories.
  - text: ₹67,999 ₹74,900 9% off
  - img
  - text: Lowest Price Live Upto ₹46,750 Off on Exchange
- link "Apple iPhone 16 Plus (Black, 256 GB) Add to Compare Apple iPhone 16 Plus (Black, 256 GB) 4.6 4,405 Ratings & 315 Reviews • 256 GB ROM • 17.02 cm (6.7 inch) Super Retina XDR Display • 48MP + 12MP | 12MP Front Camera • A18 Chip, 6 Core Processor Processor • 1 year warranty for phone and 1 year warranty for in Box Accessories. ₹89,900 Top Discount of the Sale Only few left":
  - /url: /apple-iphone-16-plus-black-256-gb/p/itma302a45837ec4?pid=MOBH4DQF7JGHH7QZ&lid=LSTMOBH4DQF7JGHH7QZXSCWPV&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_7&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBH4DQF7JGHH7QZ.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 16 Plus (Black, 256 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 16 Plus (Black, 256 GB) 4.6
  - img
  - text: 4,405 Ratings & 315 Reviews
  - list:
    - listitem: • 256 GB ROM
    - listitem: • 17.02 cm (6.7 inch) Super Retina XDR Display
    - listitem: • 48MP + 12MP | 12MP Front Camera
    - listitem: • A18 Chip, 6 Core Processor Processor
    - listitem: • 1 year warranty for phone and 1 year warranty for in Box Accessories.
  - text: ₹89,900
  - img
  - text: Top Discount of the Sale Only few left
- link "Apple iPhone 16 Plus (Black, 128 GB) Add to Compare Apple iPhone 16 Plus (Black, 128 GB) 4.6 4,405 Ratings & 315 Reviews • 128 GB ROM • 17.02 cm (6.7 inch) Super Retina XDR Display • 48MP + 12MP | 12MP Front Camera • A18 Chip, 6 Core Processor Processor • 1 year warranty for phone and 1 year warranty for in Box Accessories. ₹79,900 Top Discount of the Sale Upto ₹53,750 Off on Exchange":
  - /url: /apple-iphone-16-plus-black-128-gb/p/itm1abbae671f9ef?pid=MOBH4DQFSAXNVHME&lid=LSTMOBH4DQFSAXNVHMEL8ATIM&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_8&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBH4DQFSAXNVHME.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 16 Plus (Black, 128 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 16 Plus (Black, 128 GB) 4.6
  - img
  - text: 4,405 Ratings & 315 Reviews
  - list:
    - listitem: • 128 GB ROM
    - listitem: • 17.02 cm (6.7 inch) Super Retina XDR Display
    - listitem: • 48MP + 12MP | 12MP Front Camera
    - listitem: • A18 Chip, 6 Core Processor Processor
    - listitem: • 1 year warranty for phone and 1 year warranty for in Box Accessories.
  - text: ₹79,900
  - img
  - text: Top Discount of the Sale Upto ₹53,750 Off on Exchange
- link "Apple iPhone 16 Plus (White, 128 GB) Add to Compare Apple iPhone 16 Plus (White, 128 GB) 4.6 4,405 Ratings & 315 Reviews • 128 GB ROM • 17.02 cm (6.7 inch) Super Retina XDR Display • 48MP + 12MP | 12MP Front Camera • A18 Chip, 6 Core Processor Processor • 1 year warranty for phone and 1 year warranty for in Box Accessories. ₹79,900 Top Discount of the Sale Upto ₹53,750 Off on Exchange":
  - /url: /apple-iphone-16-plus-white-128-gb/p/itm0635ebbf8c665?pid=MOBH4DQF3AJNKARR&lid=LSTMOBH4DQF3AJNKARRT235WT&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_9&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBH4DQF3AJNKARR.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 16 Plus (White, 128 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 16 Plus (White, 128 GB) 4.6
  - img
  - text: 4,405 Ratings & 315 Reviews
  - list:
    - listitem: • 128 GB ROM
    - listitem: • 17.02 cm (6.7 inch) Super Retina XDR Display
    - listitem: • 48MP + 12MP | 12MP Front Camera
    - listitem: • A18 Chip, 6 Core Processor Processor
    - listitem: • 1 year warranty for phone and 1 year warranty for in Box Accessories.
  - text: ₹79,900
  - img
  - text: Top Discount of the Sale Upto ₹53,750 Off on Exchange
- link "Apple iPhone 16 Plus (Ultramarine, 128 GB) Add to Compare Apple iPhone 16 Plus (Ultramarine, 128 GB) 4.6 4,405 Ratings & 315 Reviews • 128 GB ROM • 17.02 cm (6.7 inch) Super Retina XDR Display • 48MP + 12MP | 12MP Front Camera • A18 Chip, 6 Core Processor Processor • 1 year warranty for phone and 1 year warranty for in Box Accessories. ₹79,900 Top Discount of the Sale Upto ₹53,750 Off on Exchange":
  - /url: /apple-iphone-16-plus-ultramarine-128-gb/p/itm3a32a91957d41?pid=MOBH4DQFKZDYZNWX&lid=LSTMOBH4DQFKZDYZNWX0NLGXD&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_10&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBH4DQFKZDYZNWX.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 16 Plus (Ultramarine, 128 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 16 Plus (Ultramarine, 128 GB) 4.6
  - img
  - text: 4,405 Ratings & 315 Reviews
  - list:
    - listitem: • 128 GB ROM
    - listitem: • 17.02 cm (6.7 inch) Super Retina XDR Display
    - listitem: • 48MP + 12MP | 12MP Front Camera
    - listitem: • A18 Chip, 6 Core Processor Processor
    - listitem: • 1 year warranty for phone and 1 year warranty for in Box Accessories.
  - text: ₹79,900
  - img
  - text: Top Discount of the Sale Upto ₹53,750 Off on Exchange
- link "Apple iPhone 15 Plus (Black, 128 GB) Add to Compare Apple iPhone 15 Plus (Black, 128 GB) 4.6 44,941 Ratings & 2,766 Reviews • 128 GB ROM • 17.02 cm (6.7 inch) Super Retina XDR Display • 48MP + 12MP | 12MP Front Camera • A16 Bionic Chip, 6 Core Processor Processor • 1 year warranty for phone and 1 year warranty for in Box Accessories. ₹69,900 Only 1 left Bank Offer":
  - /url: /apple-iphone-15-plus-black-128-gb/p/itme3a53984760fb?pid=MOBGTAGPNRQA7CS3&lid=LSTMOBGTAGPNRQA7CS3YEKCQO&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_11&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBGTAGPNRQA7CS3.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 15 Plus (Black, 128 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 15 Plus (Black, 128 GB) 4.6
  - img
  - text: 44,941 Ratings & 2,766 Reviews
  - list:
    - listitem: • 128 GB ROM
    - listitem: • 17.02 cm (6.7 inch) Super Retina XDR Display
    - listitem: • 48MP + 12MP | 12MP Front Camera
    - listitem: • A16 Bionic Chip, 6 Core Processor Processor
    - listitem: • 1 year warranty for phone and 1 year warranty for in Box Accessories.
  - text: ₹69,900
  - img
  - text: Only 1 left Bank Offer
- link "Apple iPhone 16 Plus (White, 256 GB) Add to Compare Apple iPhone 16 Plus (White, 256 GB) 4.6 4,405 Ratings & 315 Reviews • 256 GB ROM • 17.02 cm (6.7 inch) Super Retina XDR Display • 48MP + 12MP | 12MP Front Camera • A18 Chip, 6 Core Processor Processor • 1 year warranty for phone and 1 year warranty for in Box Accessories. ₹89,900 Top Discount of the Sale Upto ₹63,000 Off on Exchange":
  - /url: /apple-iphone-16-plus-white-256-gb/p/itmc63bd0635f400?pid=MOBH4DQFJBVD9HXR&lid=LSTMOBH4DQFJBVD9HXRID41K3&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_12&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBH4DQFJBVD9HXR.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 16 Plus (White, 256 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 16 Plus (White, 256 GB) 4.6
  - img
  - text: 4,405 Ratings & 315 Reviews
  - list:
    - listitem: • 256 GB ROM
    - listitem: • 17.02 cm (6.7 inch) Super Retina XDR Display
    - listitem: • 48MP + 12MP | 12MP Front Camera
    - listitem: • A18 Chip, 6 Core Processor Processor
    - listitem: • 1 year warranty for phone and 1 year warranty for in Box Accessories.
  - text: ₹89,900
  - img
  - text: Top Discount of the Sale Upto ₹63,000 Off on Exchange
- link "Apple iPhone 17 Pro (Deep Blue, 256 GB) Add to Compare Apple iPhone 17 Pro (Deep Blue, 256 GB) 4.7 6,763 Ratings & 511 Reviews • 256 GB ROM • 16.0 cm (6.3 inch) Super Retina XDR Display • 48MP + 48MP + 48MP | 18MP Front Camera • A19 Chip, 6 Core Processor Processor • Apple One (1) Year Limited Warranty ₹1,28,900 ₹1,34,900 4% off Lowest Price Live Upto ₹70,150 Off on Exchange":
  - /url: /apple-iphone-17-pro-deep-blue-256-gb/p/itm239d0b996d7f0?pid=MOBHFN6YV7GYZHSM&lid=LSTMOBHFN6YV7GYZHSMJ4KB4S&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_13&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBHFN6YV7GYZHSM.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 17 Pro (Deep Blue, 256 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 17 Pro (Deep Blue, 256 GB) 4.7
  - img
  - text: 6,763 Ratings & 511 Reviews
  - list:
    - listitem: • 256 GB ROM
    - listitem: • 16.0 cm (6.3 inch) Super Retina XDR Display
    - listitem: • 48MP + 48MP + 48MP | 18MP Front Camera
    - listitem: • A19 Chip, 6 Core Processor Processor
    - listitem: • Apple One (1) Year Limited Warranty
  - text: ₹1,28,900 ₹1,34,900 4% off
  - img
  - text: Lowest Price Live Upto ₹70,150 Off on Exchange
- link "Apple iPhone 16 Plus (Pink, 128 GB) Add to Compare Apple iPhone 16 Plus (Pink, 128 GB) 4.6 4,405 Ratings & 315 Reviews • 128 GB ROM • 17.02 cm (6.7 inch) Super Retina XDR Display • 48MP + 12MP | 12MP Front Camera • A18 Chip, 6 Core Processor Processor • 1 year warranty for phone and 1 year warranty for in Box Accessories. ₹79,900 Top Discount of the Sale Upto ₹53,750 Off on Exchange":
  - /url: /apple-iphone-16-plus-pink-128-gb/p/itm9761d2a9d8939?pid=MOBH4DQFHZ7NFCME&lid=LSTMOBH4DQFHZ7NFCMEPN9LIZ&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_14&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBH4DQFHZ7NFCME.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 16 Plus (Pink, 128 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 16 Plus (Pink, 128 GB) 4.6
  - img
  - text: 4,405 Ratings & 315 Reviews
  - list:
    - listitem: • 128 GB ROM
    - listitem: • 17.02 cm (6.7 inch) Super Retina XDR Display
    - listitem: • 48MP + 12MP | 12MP Front Camera
    - listitem: • A18 Chip, 6 Core Processor Processor
    - listitem: • 1 year warranty for phone and 1 year warranty for in Box Accessories.
  - text: ₹79,900
  - img
  - text: Top Discount of the Sale Upto ₹53,750 Off on Exchange
- link "Apple iPhone 16 Plus (Pink, 256 GB) Add to Compare Apple iPhone 16 Plus (Pink, 256 GB) 4.6 4,405 Ratings & 315 Reviews • 256 GB ROM • 17.02 cm (6.7 inch) Super Retina XDR Display • 48MP + 12MP | 12MP Front Camera • A18 Chip, 6 Core Processor Processor • 1 year warranty for phone and 1 year warranty for in Box Accessories. ₹89,900 Saver Deal Upto ₹63,000 Off on Exchange":
  - /url: /apple-iphone-16-plus-pink-256-gb/p/itm2e8da1548666b?pid=MOBH4DQFMHVMB3FH&lid=LSTMOBH4DQFMHVMB3FHXNC2US&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_15&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBH4DQFMHVMB3FH.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 16 Plus (Pink, 256 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 16 Plus (Pink, 256 GB) 4.6
  - img
  - text: 4,405 Ratings & 315 Reviews
  - list:
    - listitem: • 256 GB ROM
    - listitem: • 17.02 cm (6.7 inch) Super Retina XDR Display
    - listitem: • 48MP + 12MP | 12MP Front Camera
    - listitem: • A18 Chip, 6 Core Processor Processor
    - listitem: • 1 year warranty for phone and 1 year warranty for in Box Accessories.
  - text: ₹89,900
  - img
  - text: Saver Deal Upto ₹63,000 Off on Exchange
- link "Apple iPhone 16 Plus (Teal, 256 GB) Add to Compare Apple iPhone 16 Plus (Teal, 256 GB) 4.6 4,405 Ratings & 315 Reviews • 256 GB ROM • 17.02 cm (6.7 inch) Super Retina XDR Display • 48MP + 12MP | 12MP Front Camera • A18 Chip, 6 Core Processor Processor • 1 year warranty for phone and 1 year warranty for in Box Accessories. ₹89,900 Saver Deal Only 1 left":
  - /url: /apple-iphone-16-plus-teal-256-gb/p/itmc838d56fd8d50?pid=MOBH4DQFASMZ3YKT&lid=LSTMOBH4DQFASMZ3YKT62NU5X&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_16&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBH4DQFASMZ3YKT.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 16 Plus (Teal, 256 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 16 Plus (Teal, 256 GB) 4.6
  - img
  - text: 4,405 Ratings & 315 Reviews
  - list:
    - listitem: • 256 GB ROM
    - listitem: • 17.02 cm (6.7 inch) Super Retina XDR Display
    - listitem: • 48MP + 12MP | 12MP Front Camera
    - listitem: • A18 Chip, 6 Core Processor Processor
    - listitem: • 1 year warranty for phone and 1 year warranty for in Box Accessories.
  - text: ₹89,900
  - img
  - text: Saver Deal Only 1 left
- link "Apple iPhone Duo (Night Sky, 512 GB) Add to Compare Apple iPhone Duo (Night Sky, 512 GB) 4.3 12 Ratings & 2 Reviews • 512 GB ROM • 19.3 cm (7.6 inch) Display • 48MP + 48MP | 12MP Front Camera • A20 Pro chip, 6 Core Processor Processor • Apple One (1) Year Limited Warranty ₹3,24,900 Saver Deal Upto ₹70,150 Off on Exchange":
  - /url: /apple-iphone-duo-night-sky-512-gb/p/itm22ff9840ea659?pid=MOBHQT5JJ35SRHCR&lid=LSTMOBHQT5JJ35SRHCRX9BOGR&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_17&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBHQT5JJ35SRHCR.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone Duo (Night Sky, 512 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone Duo (Night Sky, 512 GB) 4.3
  - img
  - text: 12 Ratings & 2 Reviews
  - list:
    - listitem: • 512 GB ROM
    - listitem: • 19.3 cm (7.6 inch) Display
    - listitem: • 48MP + 48MP | 12MP Front Camera
    - listitem: • A20 Pro chip, 6 Core Processor Processor
    - listitem: • Apple One (1) Year Limited Warranty
  - text: ₹3,24,900
  - img
  - text: Saver Deal Upto ₹70,150 Off on Exchange
- link "Apple iPhone Duo (Night Sky, 256 GB) Add to Compare Apple iPhone Duo (Night Sky, 256 GB) 4.3 12 Ratings & 2 Reviews • 256 GB ROM • 19.3 cm (7.6 inch) Display • 48MP + 48MP | 12MP Front Camera • A20 Pro chip, 6 Core Processor Processor • Apple One (1) Year Limited Warranty ₹2,99,900 Saver Deal Only few left":
  - /url: /apple-iphone-duo-night-sky-256-gb/p/itmb0b75f4d2b72e?pid=MOBHQT5JJU4TTTRZ&lid=LSTMOBHQT5JJU4TTTRZ9Q4133&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_18&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBHQT5JJU4TTTRZ.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone Duo (Night Sky, 256 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone Duo (Night Sky, 256 GB) 4.3
  - img
  - text: 12 Ratings & 2 Reviews
  - list:
    - listitem: • 256 GB ROM
    - listitem: • 19.3 cm (7.6 inch) Display
    - listitem: • 48MP + 48MP | 12MP Front Camera
    - listitem: • A20 Pro chip, 6 Core Processor Processor
    - listitem: • Apple One (1) Year Limited Warranty
  - text: ₹2,99,900
  - img
  - text: Saver Deal Only few left
- link "Apple iPhone 16e (Black, 512 GB) Add to Compare Apple iPhone 16e (Black, 512 GB) 4.5 1,451 Ratings & 116 Reviews • 512 GB ROM • 15.49 cm (6.1 inch) Super Retina XDR Display • 48MP Rear Camera | 12MP Front Camera • A18 Chip, 6 Core Processor • 1 year warranty for phone and 1 year warranty for in Box Accessories. ₹89,900 Only 1 left Upto ₹63,000 Off on Exchange":
  - /url: /apple-iphone-16e-black-512-gb/p/itm193b2ff15d0ea?pid=MOBH9JVHVAB6JHTE&lid=LSTMOBH9JVHVAB6JHTESGFMI8&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_19&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBH9JVHVAB6JHTE.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 16e (Black, 512 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 16e (Black, 512 GB) 4.5
  - img
  - text: 1,451 Ratings & 116 Reviews
  - list:
    - listitem: • 512 GB ROM
    - listitem: • 15.49 cm (6.1 inch) Super Retina XDR Display
    - listitem: • 48MP Rear Camera | 12MP Front Camera
    - listitem: • A18 Chip, 6 Core Processor
    - listitem: • 1 year warranty for phone and 1 year warranty for in Box Accessories.
  - text: ₹89,900
  - img
  - text: Only 1 left Upto ₹63,000 Off on Exchange
- link "Apple iPhone Duo (Star White, 512 GB) Add to Compare Apple iPhone Duo (Star White, 512 GB) 4.3 12 Ratings & 2 Reviews • 512 GB ROM • 19.3 cm (7.6 inch) Display • 48MP + 48MP | 12MP Front Camera • A20 Pro chip, 6 Core Processor Processor • Apple One (1) Year Limited Warranty ₹3,24,900 Saver Deal Upto ₹70,150 Off on Exchange":
  - /url: /apple-iphone-duo-star-white-512-gb/p/itm081b3e403e7ae?pid=MOBHQT5JUZWC9M4E&lid=LSTMOBHQT5JUZWC9M4EEAYJ2B&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_20&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBHQT5JUZWC9M4E.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone Duo (Star White, 512 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone Duo (Star White, 512 GB) 4.3
  - img
  - text: 12 Ratings & 2 Reviews
  - list:
    - listitem: • 512 GB ROM
    - listitem: • 19.3 cm (7.6 inch) Display
    - listitem: • 48MP + 48MP | 12MP Front Camera
    - listitem: • A20 Pro chip, 6 Core Processor Processor
    - listitem: • Apple One (1) Year Limited Warranty
  - text: ₹3,24,900
  - img
  - text: Saver Deal Upto ₹70,150 Off on Exchange
- link "Apple iPhone Duo (Star White, 2 TB) Add to Compare Apple iPhone Duo (Star White, 2 TB) 4.3 12 Ratings & 2 Reviews • 2 TB ROM • 19.3 cm (7.6 inch) Display • 48MP + 48MP | 12MP Front Camera • A20 Pro chip, 6 Core Processor Processor • Apple One (1) Year Limited Warranty ₹4,49,900 Only 1 left Upto ₹70,150 Off on Exchange":
  - /url: /apple-iphone-duo-star-white-2-tb/p/itmf5c6ed7005629?pid=MOBHQT5JN4VPMCNK&lid=LSTMOBHQT5JN4VPMCNKSX0LPD&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_21&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBHQT5JN4VPMCNK.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone Duo (Star White, 2 TB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone Duo (Star White, 2 TB) 4.3
  - img
  - text: 12 Ratings & 2 Reviews
  - list:
    - listitem: • 2 TB ROM
    - listitem: • 19.3 cm (7.6 inch) Display
    - listitem: • 48MP + 48MP | 12MP Front Camera
    - listitem: • A20 Pro chip, 6 Core Processor Processor
    - listitem: • Apple One (1) Year Limited Warranty
  - text: ₹4,49,900
  - img
  - text: Only 1 left Upto ₹70,150 Off on Exchange
- link "Apple iPhone 15 Plus (Pink, 128 GB) Add to Compare Apple iPhone 15 Plus (Pink, 128 GB) 4.6 44,941 Ratings & 2,766 Reviews • 128 GB ROM • 17.02 cm (6.7 inch) Super Retina XDR Display • 48MP + 12MP | 12MP Front Camera • A16 Bionic Chip, 6 Core Processor Processor • 1 year warranty for phone and 1 year warranty for in Box Accessories. ₹69,900 Only 3 left Bank Offer":
  - /url: /apple-iphone-15-plus-pink-128-gb/p/itmecb6209a78172?pid=MOBGTAGPXUWEXXWY&lid=LSTMOBGTAGPXUWEXXWYSEAZVW&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_22&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBGTAGPXUWEXXWY.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 15 Plus (Pink, 128 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 15 Plus (Pink, 128 GB) 4.6
  - img
  - text: 44,941 Ratings & 2,766 Reviews
  - list:
    - listitem: • 128 GB ROM
    - listitem: • 17.02 cm (6.7 inch) Super Retina XDR Display
    - listitem: • 48MP + 12MP | 12MP Front Camera
    - listitem: • A16 Bionic Chip, 6 Core Processor Processor
    - listitem: • 1 year warranty for phone and 1 year warranty for in Box Accessories.
  - text: ₹69,900
  - img
  - text: Only 3 left Bank Offer
- link "Apple iPhone Duo (Star White, 256 GB) Add to Compare Apple iPhone Duo (Star White, 256 GB) 4.3 12 Ratings & 2 Reviews • 256 GB ROM • 19.3 cm (7.6 inch) Display • 48MP + 48MP | 12MP Front Camera • A20 Pro chip, 6 Core Processor Processor • Apple One (1) Year Limited Warranty ₹2,99,900 Saver Deal Upto ₹70,150 Off on Exchange":
  - /url: /apple-iphone-duo-star-white-256-gb/p/itm7a74e1c6af48a?pid=MOBHQT5J5FDZMD89&lid=LSTMOBHQT5J5FDZMD897PMO9Q&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_23&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBHQT5J5FDZMD89.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone Duo (Star White, 256 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone Duo (Star White, 256 GB) 4.3
  - img
  - text: 12 Ratings & 2 Reviews
  - list:
    - listitem: • 256 GB ROM
    - listitem: • 19.3 cm (7.6 inch) Display
    - listitem: • 48MP + 48MP | 12MP Front Camera
    - listitem: • A20 Pro chip, 6 Core Processor Processor
    - listitem: • Apple One (1) Year Limited Warranty
  - text: ₹2,99,900
  - img
  - text: Saver Deal Upto ₹70,150 Off on Exchange
- link "Apple iPhone 16 Plus (Teal, 128 GB) Add to Compare Apple iPhone 16 Plus (Teal, 128 GB) 4.6 4,405 Ratings & 315 Reviews • 128 GB ROM • 17.02 cm (6.7 inch) Super Retina XDR Display • 48MP + 12MP | 12MP Front Camera • A18 Chip, 6 Core Processor Processor • 1 year warranty for phone and 1 year warranty for in Box Accessories. ₹79,900 Top Discount of the Sale Only few left":
  - /url: /apple-iphone-16-plus-teal-128-gb/p/itmfa939eebe8adf?pid=MOBH4DQFEUZVMK6G&lid=LSTMOBH4DQFEUZVMK6GOZPF2R&marketplace=FLIPKART&q=iPhone&store=tyy%2F4io&srno=s_1_24&otracker=search&otracker1=search&fm=organic&iid=2b5c622b-bfd0-4e5e-afb3-90713d99b25e.MOBH4DQFEUZVMK6G.SEARCH&ppt=loginpage&ppn=Login_OTP&ssid=py187urwhs0000001796643556454&qH=867e57bd062c7169&ov_redirect=true
  - img "Apple iPhone 16 Plus (Teal, 128 GB)"
  - text: Add to Compare
  - img
  - text: Apple iPhone 16 Plus (Teal, 128 GB) 4.6
  - img
  - text: 4,405 Ratings & 315 Reviews
  - list:
    - listitem: • 128 GB ROM
    - listitem: • 17.02 cm (6.7 inch) Super Retina XDR Display
    - listitem: • 48MP + 12MP | 12MP Front Camera
    - listitem: • A18 Chip, 6 Core Processor Processor
    - listitem: • 1 year warranty for phone and 1 year warranty for in Box Accessories.
  - text: ₹79,900
  - img
  - text: Top Discount of the Sale Only few left
- text: Page 1 of 18
- navigation:
  - link "1":
    - /url: /search?q=iPhone&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=off&as=off&page=1
  - link "2":
    - /url: /search?q=iPhone&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=off&as=off&page=2
  - link "3":
    - /url: /search?q=iPhone&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=off&as=off&page=3
  - link "4":
    - /url: /search?q=iPhone&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=off&as=off&page=4
  - link "5":
    - /url: /search?q=iPhone&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=off&as=off&page=5
  - link "6":
    - /url: /search?q=iPhone&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=off&as=off&page=6
  - link "7":
    - /url: /search?q=iPhone&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=off&as=off&page=7
  - link "8":
    - /url: /search?q=iPhone&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=off&as=off&page=8
  - link "9":
    - /url: /search?q=iPhone&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=off&as=off&page=9
  - link "10":
    - /url: /search?q=iPhone&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=off&as=off&page=10
  - link "Next":
    - /url: /search?q=iPhone&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=off&as=off&page=2
- text: Did you find what you were looking for? Yes No Reviews for Popular Mobiles
- img "Apple iPhone 15 Plus (Pink, 128 GB)"
- link "1. Apple iPhone 15 Plus (Pink,... 4.6 44,941 Ratings&2,766 Reviews ₹69,900":
  - /url: /apple-iphone-15-plus-pink-128-gb/p/itmecb6209a78172?pid=MOBGTAGPXUWEXXWY&marketplace=FLIPKART&ov_redirect=true
  - text: 1. Apple iPhone 15 Plus (Pink,... 4.6
  - img
  - text: 44,941 Ratings&2,766 Reviews ₹69,900
- list:
  - listitem: 128 GB ROM
  - listitem: 17.02 cm (6.7 inch) Super Retina XDR Display
  - listitem: 48MP + 12MP | 12MP Front Camera
- text: Most Helpful Review 5
- img
- paragraph: Must buy!
- text: Blue colour is very light But performance is very good
- paragraph: Ashutosh Singh
- img
- paragraph: Certified Buyer
- paragraph: Jan, 2024
- text: Recent Review 5
- img
- paragraph: Excellent
- text: An awesome buy for beginners with Ios
- paragraph: Anish Kumar Jena
- img
- paragraph: Certified Buyer
- paragraph: 3 months ago
- img "Apple iPhone 17 Pro (Deep Blue, 256 GB)"
- link "2. Apple iPhone 17 Pro (Deep B... 4.7 6,763 Ratings&511 Reviews ₹1,28,900 4% off":
  - /url: /apple-iphone-17-pro-deep-blue-256-gb/p/itm239d0b996d7f0?pid=MOBHFN6YV7GYZHSM&marketplace=FLIPKART&ov_redirect=true
  - text: 2. Apple iPhone 17 Pro (Deep B... 4.7
  - img
  - text: 6,763 Ratings&511 Reviews ₹1,28,900 4% off
- list:
  - listitem: 256 GB ROM
  - listitem: 16.0 cm (6.3 inch) Super Retina XDR Display
  - listitem: 48MP + 48MP + 48MP | 18MP Front Camera
- text: Most Helpful Review 5
- img
- paragraph: Awesome
- text: Super photo quality and overall best in segments
- paragraph: Tuhin Subhra Das
- img
- paragraph: Certified Buyer
- paragraph: 5 months ago
- text: Recent Review 5
- img
- paragraph: Simply awesome
- text: Value for money, Always fan of iphone
- paragraph: Kondilla Pavan sai
- img
- paragraph: Certified Buyer
- paragraph: 7 days ago
- img "Apple iPhone 16e (Black, 512 GB)"
- link "3. Apple iPhone 16e (Black, 51... 4.5 1,451 Ratings&116 Reviews ₹89,900":
  - /url: /apple-iphone-16e-black-512-gb/p/itm193b2ff15d0ea?pid=MOBH9JVHVAB6JHTE&marketplace=FLIPKART&ov_redirect=true
  - text: 3. Apple iPhone 16e (Black, 51... 4.5
  - img
  - text: 1,451 Ratings&116 Reviews ₹89,900
- list:
  - listitem: 512 GB ROM
  - listitem: 15.49 cm (6.1 inch) Super Retina XDR Display
  - listitem: 48MP Rear Camera | 12MP Front Camera
- text: Most Helpful Review 5
- img
- paragraph: Fabulous!
- text: If u can adjust with the notch, then go for it
- paragraph: Mohit Rath
- img
- paragraph: Certified Buyer
- paragraph: 11 months ago
- text: Recent Review 5
- img
- paragraph: Terrific
- text: This phone is ultimate battery beastt at this price...gets the work done as a daily driver with no too much fancy features . Simple looks, old school single ... Read full review
- paragraph: Nachiket
- img
- paragraph: Certified Buyer
- paragraph: 1 month ago
- img "Apple iPhone 17 (Lavender, 256 GB)"
- link "4. Apple iPhone 17 (Lavender, ... 4.6 52,467 Ratings&3,597 Reviews ₹93,100 6% off":
  - /url: /apple-iphone-17-lavender-256-gb/p/itm5c650337c09ee?pid=MOBHQV9YDG7CGRAM&marketplace=FLIPKART&ov_redirect=true
  - text: 4. Apple iPhone 17 (Lavender, ... 4.6
  - img
  - text: 52,467 Ratings&3,597 Reviews ₹93,100 6% off
- list:
  - listitem: 256 GB ROM
  - listitem: 16.0 cm (6.3 inch) Super Retina XDR Display
  - listitem: 48MP + 48MP | 18MP Front Camera
- text: Most Helpful Review 5
- img
- paragraph: Highly recommended
- text: I Purchased an Iphone 17 My Dream But After I purchased it I Lost My Iphone 17 just 2 days In Buss Stand, But I am Paying EMI On Flipkart I am Very Disappoin... Read full review
- paragraph: Yoga Narasimha
- img
- paragraph: Certified Buyer
- paragraph: 5 months ago
- text: Recent Review 4
- img
- paragraph: Pretty good
- text: The camera quality could be improved at this price
- paragraph: Ram Avatar
- img
- paragraph: Certified Buyer
- paragraph: 1 day ago
- img "Apple iPhone 15 (Blue, 128 GB)"
- link "5. Apple iPhone 15 (Blue, 128 ... 4.6 2,50,559 Ratings&10,731 Reviews ₹67,999 9% off":
  - /url: /apple-iphone-15-blue-128-gb/p/itm387c20f1f5347?pid=MOBHQV9YZGYG64U7&marketplace=FLIPKART&ov_redirect=true
  - text: 5. Apple iPhone 15 (Blue, 128 ... 4.6
  - img
  - text: 2,50,559 Ratings&10,731 Reviews ₹67,999 9% off
- list:
  - listitem: 128 GB ROM
  - listitem: 15.49 cm (6.1 inch) Super Retina XDR Display
  - listitem: 48MP + 12MP | 12MP Front Camera
- text: Most Helpful Review 5
- img
- paragraph: Mind-blowing purchase
- text: Great for photography nd videography Especially inbuilt 2x zoom helps a lot which is missing in previous basic models
- paragraph: Dr Rohith Gurugubelli
- img
- paragraph: Certified Buyer
- paragraph: Sep, 2024
- text: Recent Review 5
- img
- paragraph: Terrific
- text: Working fine as it is Apple product
- paragraph: Rajdeep Singh
- img
- paragraph: Certified Buyer
- paragraph: 8 days ago
- contentinfo:
  - text: ABOUT
  - link "Contact Us":
    - /url: /helpcentre?otracker=footer_navlinks
  - link "About Us":
    - /url: https://corporate.flipkart.net/corporate-home
  - link "Careers":
    - /url: https://www.flipkartcareers.com/?otracker=footer_navlinks
  - link "Flipkart Stories":
    - /url: http://stories.flipkart.com/?otracker=footer_navlinks
  - link "Press":
    - /url: http://stories.flipkart.com/category/top-stories/news/
  - link "Corporate Information":
    - /url: /corporate-information
  - text: GROUP COMPANIES
  - link "Myntra":
    - /url: https://www.myntra.com/
  - link "Cleartrip":
    - /url: https://www.cleartrip.com/
  - link "Shopsy":
    - /url: https://www.shopsy.in/
  - text: HELP
  - link "Payments":
    - /url: /pages/payments
  - link "Shipping":
    - /url: /pages/shipping
  - link "Cancellation & Returns":
    - /url: /helpcentre?catalog=55c9c6edb000002e002c1701&view=CATALOG
  - link "FAQ":
    - /url: /helpcentre?catalog=55c9c8e2b0000023002c1702&view=CATALOG
  - text: CONSUMER POLICY
  - link "Cancellation & Returns":
    - /url: /pages/returnpolicy?otracker=footer_navlinks
  - link "Terms Of Use":
    - /url: /pages/terms?otracker=footer_navlinks
  - link "Security":
    - /url: /pages/paymentsecurity?otracker=footer_navlinks
  - link "Privacy":
    - /url: /pages/privacypolicy?otracker=footer_navlinks
  - link "Sitemap":
    - /url: /sitemap?otracker=footer_navlinks
  - link "Grievance Redressal":
    - /url: /pages/grievance-redressal-mechanism?otracker=footer_navlinks
  - link "EPR Compliance":
    - /url: /pages/ewaste-compliance-tnc?otracker=footer_navlinks
  - link "FSSAI Food Safety Connect App":
    - /url: https://fssai.gov.in/cms/food-safety-connect.php
  - link "Dark Pattern Self-Audit Certification":
    - /url: https://static-assets-web.flixcart.com/apex-static/pdfs/declaration-fkn-dark-pattern-guidelines-4-1.pdf
  - text: "Mail Us:"
  - paragraph: Flipkart Internet Private Limited,
  - paragraph: Buildings Alyssa, Begonia &
  - paragraph: Clove Embassy Tech Village,
  - paragraph: Outer Ring Road, Devarabeesanahalli Village,
  - paragraph: Bengaluru, 560103,
  - paragraph: Karnataka, India
  - text: Social
  - link:
    - /url: https://www.facebook.com/flipkart
    - img
  - link:
    - /url: https://www.twitter.com/flipkart
    - img
  - link:
    - /url: https://www.youtube.com/flipkart
    - img
  - link:
    - /url: https://www.instagram.com/flipkart
    - img
  - text: "Registered Office Address:"
  - paragraph: Flipkart Internet Private Limited,
  - paragraph: Buildings Alyssa, Begonia &
  - paragraph: Clove Embassy Tech Village,
  - paragraph: Outer Ring Road, Devarabeesanahalli Village,
  - paragraph: Bengaluru, 560103,
  - paragraph: Karnataka, India
  - paragraph: "CIN : U51109KA2012PTC066107"
  - paragraph:
    - text: "Telephone:"
    - link "044-45614700":
      - /url: tel:044-45614700
    - text: /
    - link "044-67415800":
      - /url: tel:044-67415800
  - img
  - link "Become a Seller":
    - /url: https://seller.flipkart.com/?utm_source=fkwebsite&utm_medium=websitedirect
  - img
  - text: Advertise
  - img
  - link "Gift Cards":
    - /url: /the-gift-card-store?otracker=footer_navlinks
  - img
  - link "Help Center":
    - /url: /helpcentre?otracker=footer_navlinks
  - text: © 2007-2026 Flipkart.com
  - img
```

# Test source

```ts
  1   | 
  2   | import { Page, expect } from '@playwright/test';
  3   | 
  4   | type ProductTestData = {
  5   |   productName: string;
  6   |   sortOption?: string;
  7   |   networkType?: string;
  8   |   category?: string;
  9   |   displaySize?: string;
  10  |   ram?: string;
  11  |   processor?: string;
  12  |   customerRating?: string;
  13  | };
  14  | 
  15  | export class FilterPage {
  16  |   page: Page;
  17  | 
  18  |   constructor(page: Page) {
  19  |     this.page = page;
  20  |   }
  21  | 
  22  |   // Select a filter option
  23  |   async selectFilterOption(option: string) {
  24  |     const filterOption = this.page.getByText(option, {
  25  |       exact: true
  26  |     }).first();
  27  | 
  28  |     await expect(filterOption).toBeVisible({
  29  |       timeout: 20000
  30  |     });
  31  | 
  32  |     await filterOption.click();
  33  | 
  34  |     console.log('Filter selected:', option);
  35  |   }
  36  | 
  37  |   // Open filter section and select option
  38  |   async selectSectionOption(section: string, option: string) {
  39  |     console.log('Checking filter:', section, option);
  40  | 
  41  |     let optionLocator;
  42  | 
  43  |     // Display Size filter
  44  |     if (section === 'Display Size') {
  45  |       optionLocator = this.page.getByText(/8.*10.*inch/i).first();
  46  |     } else {
  47  |       optionLocator = this.page.getByText(option, {
  48  |         exact: true
  49  |       }).first();
  50  |     }
  51  | 
  52  |     // Open section if option is not visible
  53  |     if (!(await optionLocator.isVisible().catch(() => false))) {
  54  |       const sectionLocator = this.page.getByText(section, {
  55  |         exact: true
  56  |       }).first();
  57  | 
  58  |       await expect(sectionLocator).toBeVisible({
  59  |         timeout: 20000
  60  |       });
  61  | 
  62  |       await sectionLocator.click();
  63  | 
  64  |       console.log(section, 'section opened');
  65  |     }
  66  | 
  67  |     // Verify option is visible
> 68  |     await expect(optionLocator).toBeVisible({
      |                                 ^ Error: expect(locator).toBeVisible() failed
  69  |       timeout: 20000
  70  |     });
  71  | 
  72  |     // Select  option
  73  |     await optionLocator.click();
  74  | 
  75  |     console.log(option, 'selected successfully');
  76  |   }
  77  | 
  78  |   // Network Type filter
  79  |   async selectNetworkType(option: string) {
  80  |     await this.selectSectionOption('Network Type', option);
  81  |   }
  82  | 
  83  |   // Apply filters based on JSON data
  84  |   async applyProductFilters(product: ProductTestData) {
  85  |     console.log('Applying filters for:', product.productName);
  86  | 
  87  |     // Sort products
  88  |     if (product.sortOption) {
  89  |       await this.selectFilterOption(product.sortOption);
  90  |     }
  91  | 
  92  |     // Samsung category - Tablets
  93  |     if (product.category) {
  94  |       await this.selectFilterOption(product.category);
  95  |     }
  96  | 
  97  |     // Samsung Display Size
  98  |     if (product.displaySize) {
  99  |       await this.selectSectionOption(
  100 |         'Display Size',
  101 |         product.displaySize
  102 |       );
  103 |     }
  104 | 
  105 |     // iPhone Network Type
  106 |     if (product.networkType) {
  107 |       await this.selectNetworkType(product.networkType);
  108 |     }
  109 | 
  110 |     // RAM filter
  111 |     if (product.ram) {
  112 |       await this.selectSectionOption('RAM', product.ram);
  113 |     }
  114 | 
  115 |     // Processor filter
  116 |     if (product.processor) {
  117 |       await this.selectSectionOption(
  118 |         'Processor',
  119 |         product.processor
  120 |       );
  121 |     }
  122 | 
  123 |     // Customer Rating filter
  124 |     if (product.customerRating) {
  125 |       await this.selectSectionOption(
  126 |         'Customer Ratings',
  127 |         product.customerRating
  128 |       );
  129 |     }
  130 | 
  131 |     console.log('Filter processing completed:', product.productName);
  132 |   }
  133 | }
  134 | 
```