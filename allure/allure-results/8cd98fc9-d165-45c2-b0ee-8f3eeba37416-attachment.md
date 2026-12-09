# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\flipkart\flipkart-endtoend.spec.ts >> Flipkart login and product search >> Search products, add available products and verify cart
- Location: tests\ui\flipkart\flipkart-endtoend.spec.ts:83:3

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /search/i
Received string:  "https://www.flipkart.com/"
Timeout: 10000ms

Call log:
  - Expect "toHaveURL" with timeout 10000ms
    21 × locator resolved to <html lang="en-IN" class="en-fonts-loaded useInterFont">…</html>
       - unexpected value "https://www.flipkart.com/"

```

```yaml
- img "Image"
- img "Image"
- link "Image Image":
  - /url: /flights-travel-uhp-at-store?marketplace=FKT
  - img "Image"
  - img "Image"
- img
- text: Location not set Select delivery location
- img
- link "0":
  - /url: /supercoin
  - img
  - text: "0"
- banner:
  - button "Search for Products, Brands and More":
    - img "Search Icon"
  - textbox "Search for Products, Brands and More"
  - link "lakshmi":
    - /url: "#"
    - img "lakshmi"
    - text: lakshmi
  - img "Chevron"
  - link "More":
    - /url: "#"
  - img "Chevron"
  - link "Cart 15 Cart":
    - /url: /viewcart?marketplace=FLIPKART
    - img "Cart"
    - text: 15 Cart
- link "For You":
  - /url: https://www.flipkart.com/
  - img
  - heading "For You"
- link "Fashion":
  - /url: /ss-26-base-inline-at-store
  - img
  - text: Fashion
- link "Mobiles":
  - /url: /on-budget-clp-mobile-phones-nov-bau-2026-at-store
  - img
  - text: Mobiles
- link "Electronics":
  - /url: /new-elec-clp-march-at-store
  - img
  - text: Electronics
- link "Beauty":
  - /url: /bpc-bau-new-inline-at-store
  - img
  - text: Beauty
- link "Home":
  - /url: /home-kitchen-25-at-store
  - img
  - text: Home
- link "Appliances":
  - /url: /tv-and-appliances-inline-ab-at-store
  - img
  - text: Appliances
- link "Toys, baby care":
  - /url: /toysbc-new26-inline-at-store
  - img
  - text: Toys, baby care
- link "Food and healthcare":
  - /url: /fnhc-2025-new-at-store
  - img
  - text: Food and healthcare
- link "Auto accessories":
  - /url: /aa-2025-new-at-store
  - img
  - text: Auto accessories
- link "Sports & fitness":
  - /url: /sf-inline-2025-at-store
  - img
  - text: Sports & fitness
- link "Furniture":
  - /url: /india-ka-furniture-studio-inlines-at-store
  - img
  - text: Furniture
- link "Books":
  - /url: /books-at-store
  - img
  - text: Books
- link "2 Wheeleers":
  - /url: /twowheelers-at-store
  - img
  - text: 2 Wheeleers
- link "Image":
  - /url: /womens-ethnic-sets/~cs-gfa76itvgr/pr?sid=clo%2Ccfv%2Citg%2Ctys&collection-tab-name=kurtsets&sort=popularity&p%5B%5D=facets.discount_range_v1%255B%255D%3D60%2525%2Bor%2Bmore&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiSUFEIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fX19fQ%3D%3D&nnc=TSRWY4P9W7NC_IAD
  - img "Image"
- link "Image":
  - /url: /j9e/abm/8qx/~cs-qiglbvd4jb/pr?sid=j9e%2Cabm%2C8qx&collection-tab-name=Selected+top+sellers&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiSUFEIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fX19fQ%3D%3D&nnc=IG4ALVIZOTDE_IAD
  - img "Image"
- link "Image":
  - /url: /nothing-phone-4a-white-128-gb/p/itm47712249513d4?pid=MOBHQENATV85KYCZ&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=L7I2968NOKBF_AD
  - img "Image"
- link "Image":
  - /url: /samsung-galaxy-s26-5g-iwit-cobalt-violet-512-gb/p/itm13cd541fb67fe?pid=MOBHHY6NHHQDRKTY&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=S94M7QJG8ZF1_AD
  - img "Image"
- link "Image":
  - /url: /mivi-one-5g-green-128-gb/p/itm596121720eed0?pid=MOBHR3ZPGHBTGAUG&marketplace=FLIPKART&lid=LSTMOBHR3ZPGHBTGAUG0YU7DT&fm=organic&pageUID=1796384229514&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=ZL3J1GWX5U4H_AD
  - img "Image"
- link "Image":
  - /url: /laptops/~cs-4botmc94z5/pr?sid=6bo%2Cb5g&collection-tab-name=Laptops&sort=price_asc&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=L56F1FL0J25D_AD
  - img "Image"
- link "Image":
  - /url: /laptops/~cs-djjxkjhrpk/pr?sid=6bo%2Cb5g&collection-tab-name=Laptops&sort=price_asc&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=8K90IFREH3VX_AD
  - img "Image"
- link "Image":
  - /url: /laptops/~cs-gec7k8j3zl/pr?sid=6bo%2Cb5g&collection-tab-name=Laptops&sort=price_asc&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=1FFMOUY8O2H6_AD
  - img "Image"
- link "Image":
  - /url: /samsung-crystal-4k-vision-ai-138-cm-55-inch-ultra-hd-4k-led-smart-tizen-tv-2026-30w-speakers-upscaling-hdr-10-football-mode-voice-assistance-remote-control-purcolor-metal-stream-design-knox-security-150-free-channels/p/itmcf3b6e1e1fa19?pid=TVSHMX46UTUMST4T&marketplace=FLIPKART&lid=LSTTVSHMX46UTUMST4T5YAURI&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=M60JBVWJ6F1A_AD
  - img "Image"
- link "Image":
  - /url: /hmd-vibe2-5g-nordic-blue-128-gb/p/itm71c3ae6df2a26?pid=MOBHN6XYNGZQCBWB&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=ZFA8BOWQTVVU_AD
  - img "Image"
- img "Image"
- text: Lakshmi, still looking for these?
- link "Image ↓9% Mobiles ₹64,599":
  - /url: /rvs-clp-landing-page-at-store?screen=clp&pk=stores%3Dtyy%2F4io%2F~pIds%3DMOBHQV9YZGYG64U7~contentTags%3DRVS_LANDING_PAGE&marketplace=FLIPKART&cat=Mobile&bu=Mobile
  - img "Image"
  - text: ↓9% Mobiles ₹64,599
- link "Image External SSD ₹25,849":
  - /url: /item/p/product?pid=ACCFTZGREYWPY4GE&marketplace=FLIPKART
  - img "Image"
  - text: External SSD ₹25,849
- link "Image Tablets ₹18,845":
  - /url: /item/p/product?pid=TABHFTNZVFXFPUHZ&marketplace=FLIPKART
  - img "Image"
  - text: Tablets ₹18,845
- link "Image Smart Watches ₹19,999":
  - /url: /item/p/product?pid=SMWHFSWRADP8JPVQ&marketplace=FLIPKART
  - img "Image"
  - text: Smart Watches ₹19,999
- link "Image Women's Slippers & Flip Flops ₹219":
  - /url: /rvs-clp-landing-page-at-store?screen=clp&pk=stores%3Dosp%2Fiko%2Fiz7~pIds%3DSFFGNYTPYFSFHBFM~contentTags%3DRVS_LANDING_PAGE&marketplace=FLIPKART&cat=WomenFashionFootwear&bu=LifeStyle
  - img "Image"
  - text: Women's Slippers & Flip Flops ₹219
- link "Image Women's Footwear View Store":
  - /url: /rvs-clp-landing-page-at-store?screen=clp&pk=stores%3Dosp%2Fiko%2F~pIds%3DSNDHR5DG9SEGAJED~contentTags%3DRVS_LANDING_PAGE&marketplace=FLIPKART&cat=WomenFashionFootwear&bu=LifeStyle
  - img "Image"
  - text: Women's Footwear View Store
- button:
  - img
- text: Suggested For You
- link:
  - /url: /smart-suggested-product-expanded-at-store?pk=stores%3Dupp%2Fbqi%2F%2FpIds%3DLBXHFKP7GEGAS2MX%7EcontentTags%3DADD_PARENT_TO_WIDGET%7Emarketplace%3DFLIPKART%7EwidgetType%3DproductCardV2%7EcontentType%3DbullseyePersonalisedReco&marketplace=FLIPKART&store=upp/bqi/
  - img
- link "Image 4.3 Classic Essentials BOSTON Borosilicate Glass Round Lunch box set (400 ml Each) Office Tiffin 3 Containers Glass Office Lunch Box 1200 ml ₹1,500 ₹485 ₹470 with Basket offer":
  - /url: /classic-essentials-boston-borosilicate-glass-round-lunch-box-set-400-ml-each-office-tiffin-3-containers/p/itm03c6fb7618faf?pid=LBXHFKP7HHCQYGZC&lid=LSTLBXHFKP7HHCQYGZCMQ0VWU&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJyZWNvIiwicHJwdCI6ImhwIiwibWlkIjoicGVyc29uYWxpc2VkUmVjb21tZW5kYXRpb24vcDJwLXNhbWUifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjQ4NSJ9
  - img "Image"
  - text: "4.3"
  - img
  - text: Classic Essentials BOSTON Borosilicate Glass Round Lunch box set (400 ml Each) Office Tiffin 3 Containers Glass Office Lunch Box 1200 ml ₹1,500 ₹485 ₹470 with Basket offer
- link "Image 4.3 TREO All Fresh Tiffin With Insulated Jacket 3 X 400ml Containers, (Always Bhukha) 3 Containers Glass Office Lunch Box 400 ml ₹1,399 ₹768":
  - /url: /treo-all-fresh-tiffin-insulated-jacket-3-x-400ml-containers-always-bhukha-containers-glass-office-lunch-box/p/itmdf4d9e6ee2b1e?pid=LBXH56YYVXRXYQWF&lid=LSTLBXH56YYVXRXYQWFWCQ99O&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJyZWNvIiwicHJwdCI6ImhwIiwibWlkIjoicGVyc29uYWxpc2VkUmVjb21tZW5kYXRpb24vcDJwLXNhbWUifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6Ijc2OCJ9
  - img "Image"
  - text: "4.3"
  - img
  - text: TREO All Fresh Tiffin With Insulated Jacket 3 X 400ml Containers, (Always Bhukha) 3 Containers Glass Office Lunch Box 400 ml ₹1,399 ₹768
- link "Image 4 Sigri-wala GREY Lunch Box Set Of 7 Containers Plastic Office Lunch Box 1250 ml ₹1,999 ₹571":
  - /url: /sigri-wala-grey-lunch-box-set-7-containers-plastic-office/p/itmaa0ea28158d39?pid=LBXHK4XZHXX5PTFB&lid=LSTLBXHK4XZHXX5PTFBTAJRB1&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJyZWNvIiwicHJwdCI6ImhwIiwibWlkIjoicGVyc29uYWxpc2VkUmVjb21tZW5kYXRpb24vcDJwLXNhbWUifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjU3MSJ9
  - img "Image"
  - text: "4"
  - img
  - text: Sigri-wala GREY Lunch Box Set Of 7 Containers Plastic Office Lunch Box 1250 ml ₹1,999 ₹571
- link "Image 4.3 Classic Essentials TerraDine Borosilicate Glass Microwave Safe Lunch Box 400ml Round Leakproof 3 Containers Glass School Lunch Box 400 ml, Microwave Safe ₹1,499 ₹564":
  - /url: /classic-essentials-terradine-borosilicate-glass-microwave-safe-lunch-box-400ml-round-leakproof-3-containers-school/p/itm5b4acf35522c7?pid=LBXHRHGVK5GFKKRE&lid=LSTLBXHRHGVK5GFKKREGQFVE8&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJyZWNvIiwicHJwdCI6ImhwIiwibWlkIjoicGVyc29uYWxpc2VkUmVjb21tZW5kYXRpb24vcDJwLXNhbWUifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjU2NCJ9
  - img "Image"
  - text: "4.3"
  - img
  - text: Classic Essentials TerraDine Borosilicate Glass Microwave Safe Lunch Box 400ml Round Leakproof 3 Containers Glass School Lunch Box 400 ml, Microwave Safe ₹1,499 ₹564
- link "Image 4.4 Classic Essentials BOSTON Borosilicate Glass Lunchbox set with Bottle | Square Set (400 ml Each) 3 Containers Glass Office Lunch Box 1200 ml, Microwave Safe ₹2,000 ₹804":
  - /url: /classic-essentials-boston-borosilicate-glass-lunchbox-set-bottle-square-400-ml-each-3-containers-office-lunch-box/p/itmad2e120721d57?pid=LBXHGNW2H78PVG4V&lid=LSTLBXHGNW2H78PVG4VSTPAAR&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJyZWNvIiwicHJwdCI6ImhwIiwibWlkIjoicGVyc29uYWxpc2VkUmVjb21tZW5kYXRpb24vcDJwLXNhbWUifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjgwNCJ9
  - img "Image"
  - text: "4.4"
  - img
  - text: Classic Essentials BOSTON Borosilicate Glass Lunchbox set with Bottle | Square Set (400 ml Each) 3 Containers Glass Office Lunch Box 1200 ml, Microwave Safe ₹2,000 ₹804
- link "Image 4.4 Magnus Vivid Glass Lunch Box with Vertical Linen Pouch and Fixed Clip 3 Containers Glass Office Lunch Box 960 ml ₹1,350 ₹564":
  - /url: /magnus-vivid-glass-lunch-box-vertical-linen-pouch-fixed-clip-3-containers-office/p/itmd087d74c00860?pid=LBXH7HY5AXDWGPJA&lid=LSTLBXH7HY5AXDWGPJAQBBRFY&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJyZWNvIiwicHJwdCI6ImhwIiwibWlkIjoicGVyc29uYWxpc2VkUmVjb21tZW5kYXRpb24vcDJwLXNhbWUifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjU2NCJ9
  - img "Image"
  - text: "4.4"
  - img
  - text: Magnus Vivid Glass Lunch Box with Vertical Linen Pouch and Fixed Clip 3 Containers Glass Office Lunch Box 960 ml ₹1,350 ₹564
- img
- text: Suggested For You
- link:
  - /url: /smart-suggested-product-expanded-at-store?pk=stores%3Dtyy%2F4io%2F%2FpIds%3DMOBFWBYZ8DNJNY7N%7EcontentTags%3DADD_PARENT_TO_WIDGET%7Emarketplace%3DFLIPKART%7EwidgetType%3DproductCardV2%7EcontentType%3DbullseyePersonalisedReco&marketplace=FLIPKART&store=tyy/4io/
  - img
- link "Image 4.6 Apple iPhone 15 (Blue, 128 GB) ₹74,900 ₹67,999 ₹64,599 with Bank offer":
  - /url: /apple-iphone-15-blue-128-gb/p/itm387c20f1f5347?pid=MOBHQV9YZGYG64U7&lid=LSTMOBHQV9YZGYG64U7WLKZD8&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJyZWNvIiwicHJwdCI6ImhwIiwibWlkIjoicGVyc29uYWxpc2VkUmVjb21tZW5kYXRpb24vcDJwLXNhbWUifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjY3OTk5In0=
  - img "Image"
  - text: "4.6"
  - img
  - text: Apple iPhone 15 (Blue, 128 GB) ₹74,900 ₹67,999 ₹64,599 with Bank offer
- link "Image 4.6 Samsung Galaxy S25 5G Snapdragon (Mint, 128 GB) 12 GB RAM ₹1,04,999 ₹59,499 ₹56,524 with Bank offer":
  - /url: /samsung-galaxy-s25-5g-snapdragon-mint-128-gb/p/itmce254cb90f8d4?pid=MOBHQDMKZEFNNVW2&lid=LSTMOBHQDMKZEFNNVW2DJOWYO&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJyZWNvIiwicHJwdCI6ImhwIiwibWlkIjoicGVyc29uYWxpc2VkUmVjb21tZW5kYXRpb24vcDJwLXNhbWUifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjU5NDk5In0=
  - img "Image"
  - text: "4.6"
  - img
  - text: Samsung Galaxy S25 5G Snapdragon (Mint, 128 GB) 12 GB RAM ₹1,04,999 ₹59,499 ₹56,524 with Bank offer
- link "Image 4.5 Google Pixel 10a (Fog, 256 GB) 8 GB RAM ₹55,999 ₹52,999 with NCEMI offer":
  - /url: /google-pixel-10a-fog-256-gb/p/itmeaa46d52e228a?pid=MOBHP6CEG7VDZHSW&lid=LSTMOBHP6CEG7VDZHSWDTANPD&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJyZWNvIiwicHJwdCI6ImhwIiwibWlkIjoicGVyc29uYWxpc2VkUmVjb21tZW5kYXRpb24vcDJwLXNhbWUifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjU1OTk5In0=
  - img "Image"
  - text: "4.5"
  - img
  - text: Google Pixel 10a (Fog, 256 GB) 8 GB RAM ₹55,999 ₹52,999 with NCEMI offer
- link "Image 4.6 Apple iPhone 17 (Lavender, 256 GB) ₹99,900 ₹93,100 ₹89,100 with Bank offer":
  - /url: /apple-iphone-17-lavender-256-gb/p/itm5c650337c09ee?pid=MOBHQV9YDG7CGRAM&lid=LSTMOBHQV9YDG7CGRAMOQWOKL&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJyZWNvIiwicHJwdCI6ImhwIiwibWlkIjoicGVyc29uYWxpc2VkUmVjb21tZW5kYXRpb24vcDJwLXNhbWUifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjkzMTAwIn0=
  - img "Image"
  - text: "4.6"
  - img
  - text: Apple iPhone 17 (Lavender, 256 GB) ₹99,900 ₹93,100 ₹89,100 with Bank offer
- link "Image 4.5 Google Pixel 10a (Obsidian, 256 GB) 8 GB RAM ₹55,999 ₹52,999 with NCEMI offer":
  - /url: /google-pixel-10a-obsidian-256-gb/p/itm362a5eb9c09e6?pid=MOBHP6CEGN8H9WD6&lid=LSTMOBHP6CEGN8H9WD63LNSOM&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJyZWNvIiwicHJwdCI6ImhwIiwibWlkIjoicGVyc29uYWxpc2VkUmVjb21tZW5kYXRpb24vcDJwLXNhbWUifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjU1OTk5In0=
  - img "Image"
  - text: "4.5"
  - img
  - text: Google Pixel 10a (Obsidian, 256 GB) 8 GB RAM ₹55,999 ₹52,999 with NCEMI offer
- link "Image 4.4 Google Pixel 10 Pro XL (Moonstone, 256 GB) 16 GB RAM ₹1,24,999 ₹1,19,999 with NCEMI offer":
  - /url: /google-pixel-10-pro-xl-moonstone-256-gb/p/itm216f8eb77c964?pid=MOBHEXHRWJFX3HVP&lid=LSTMOBHEXHRWJFX3HVP6NYKRX&hl_lid=&marketplace=FLIPKART&fm=eyJ3dHAiOiJyZWNvIiwicHJwdCI6ImhwIiwibWlkIjoicGVyc29uYWxpc2VkUmVjb21tZW5kYXRpb24vcDJwLXNhbWUifQ%3D%3D&ctx=eyJkZWxpdmVyZWRCeSI6IiIsImRpc3BsYXlQcmljZSI6IjEyNDk5OSJ9
  - img "Image"
  - text: "4.4"
  - img
  - text: Google Pixel 10 Pro XL (Moonstone, 256 GB) 16 GB RAM ₹1,24,999 ₹1,19,999 with NCEMI offer
- img
- link "Image":
  - /url: /buy-buy-sale-at-store?param=3782
  - img "Image"
- img "Image"
- text: Interesting finds
- link "Image Dhamakedar Deals From ₹49":
  - /url: /kitchen-cookware-serveware/kitchen-storage-containers/kitchen-containers/pr?sid=upp%2C5ix%2C01e&marketplace=FLIPKART&p%5B%5D=facets.price_range.from%3D49&p%5B%5D=facets.price_range.to%3DMax&hpid=KxUPD_GbIXU3S3H3sdbTIap7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJGcm9tIOKCuTQ5Il0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fSwiaGVyb1BpZCI6eyJzaW5nbGVWYWx1ZUF0dHJpYnV0ZSI6eyJrZXkiOiJoZXJvUGlkIiwiaW5mZXJlbmNlVHlwZSI6IlBJRCIsInZhbHVlIjoiQ05UR1FQNzlCU1k5TlFIQyIsInZhbHVlVHlwZSI6IlNJTkdMRV9WQUxVRUQifX0sInRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIktpdGNoZW4gQ29udGFpbmVycyJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
  - img "Image"
  - text: Dhamakedar Deals From ₹49
- link "Image Grab or gone Under ₹499":
  - /url: /womens-ethnic-sets/pr?sid=clo%2Ccfv%2Citg%2Ctys&p%5B%5D=facets.price_range.from%3DMin&p%5B%5D=facets.price_range.to%3D499&Param=5428&hpid=Y_24MmLeaVnmop7AmjyigKp7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJVbmRlciDigrk0OTkiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19LCJoZXJvUGlkIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6Imhlcm9QaWQiLCJpbmZlcmVuY2VUeXBlIjoiUElEIiwidmFsdWUiOiJFVEhIRkJQQVdWWVpZWEZQIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwidGl0bGUiOnsibXVsdGlWYWx1ZWRBdHRyaWJ1dGUiOnsia2V5IjoidGl0bGUiLCJpbmZlcmVuY2VUeXBlIjoiVElUTEUiLCJ2YWx1ZXMiOlsiS3VydGEgc2V0cyJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
  - img "Image"
  - text: Grab or gone Under ₹499
- link "Image Lowest Price Ever! From ₹129":
  - /url: /kitchen-cookware-serveware/kitchen-storage-containers/kitchen-racks/pr?sid=upp%2C5ix%2Ctlu&marketplace=FLIPKART&p%5B%5D=facets.fulfilled_by%255B%255D%3DF-Assured&p%5B%5D=facets.rating%255B%255D%3D3%25E2%2598%2585%2B%2526%2Babove&hpid=vw2xrOemPDIgxXtl6uyXsap7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJGcm9tIOKCuTEyOSJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX0sImhlcm9QaWQiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiaGVyb1BpZCIsImluZmVyZW5jZVR5cGUiOiJQSUQiLCJ2YWx1ZSI6IktSS0czU01SR1pSSENBS1IiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19LCJ0aXRsZSI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ0aXRsZSIsImluZmVyZW5jZVR5cGUiOiJUSVRMRSIsInZhbHVlcyI6WyJLaXRjaGVuIFJhY2tzIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D
  - img "Image"
  - text: Lowest Price Ever! From ₹129
- link "Image Buy now From ₹199":
  - /url: /handbags/pr?sid=reh%2Cihu%2Cm08&p%5B%5D=facets.brand%255B%255D%3DLIKE%2BSTYLE&p%5B%5D=facets.brand%255B%255D%3DPEARLUXIS&p%5B%5D=facets.brand%255B%255D%3DFargo&p%5B%5D=facets.brand%255B%255D%3DRitupal%2BCOLLECTION&p%5B%5D=facets.brand%255B%255D%3DLaFille&p%5B%5D=facets.brand%255B%255D%3DExotic&p%5B%5D=facets.brand%255B%255D%3DRoss%2BBrown&p%5B%5D=facets.brand%255B%255D%3DCREEPER&p%5B%5D=facets.brand%255B%255D%3DCleto&p%5B%5D=facets.brand%255B%255D%3Dkhatushyam%2Bcollection&p%5B%5D=facets.brand%255B%255D%3DKhatuShyam%2BCollections&p%5B%5D=facets.brand%255B%255D%3DSTORITE&p%5B%5D=facets.brand%255B%255D%3DWildmoda&p%5B%5D=facets.brand%255B%255D%3DSnappy&p%5B%5D=facets.brand%255B%255D%3DEVOLIC&p%5B%5D=facets.brand%255B%255D%3Dperfect%2Bleather&p%5B%5D=facets.brand%255B%255D%3DHaveGlam&p%5B%5D=facets.brand%255B%255D%3DCarryLux&p%5B%5D=facets.brand%255B%255D%3DLeather%2BLand&p%5B%5D=facets.brand%255B%255D%3DALONZO&p%5B%5D=facets.brand%255B%255D%3DLookout%2BFashion&p%5B%5D=facets.brand%255B%255D%3DSGM%2BFashion&p%5B%5D=facets.brand%255B%255D%3DTHE%2BSACK%2BCO&p%5B%5D=facets.brand%255B%255D%3DBANDICOOT&p%5B%5D=facets.brand%255B%255D%3DADISA&p%5B%5D=facets.brand%255B%255D%3DAnekaant&p%5B%5D=facets.brand%255B%255D%3DARK%2BFASHION&p%5B%5D=facets.brand%255B%255D%3DBelladona&p%5B%5D=facets.brand%255B%255D%3DDONICY&p%5B%5D=facets.brand%255B%255D%3DZOKER&p%5B%5D=facets.brand%255B%255D%3DLEKHX&p%5B%5D=facets.price_range.from%3D199&p%5B%5D=facets.price_range.to%3DMax&param=65767676&hpid=R1vghDCNPn2wqY1nIpYNG6p7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJGcm9tIOKCuTE5OSJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX0sImhlcm9QaWQiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiaGVyb1BpZCIsImluZmVyZW5jZVR5cGUiOiJQSUQiLCJ2YWx1ZSI6IkhNQkg1M0ZGUFVEV0NZSjMiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19LCJ0aXRsZSI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ0aXRsZSIsImluZmVyZW5jZVR5cGUiOiJUSVRMRSIsInZhbHVlcyI6WyJIYW5kYmFncyJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
  - img "Image"
  - text: Buy now From ₹199
- text: In The Spotlight
- link "Image":
  - /url: /beauty-and-grooming/~cs-diwj61w4u6/pr?sid=g9b&collection-tab-name=O3%2B&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=E74U99C73XSG_AD
  - img "Image"
- link "Image":
  - /url: /0pm/~cs-ejh6kjwtfm/pr?sid=0pm&collection-tab-name=BOAT_PA&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=MU1EHQXMZH1E_AD
  - img "Image"
- link "Image":
  - /url: /food-products/edible-oil/jivo~brand/pr?sid=eat%2C18p&marketplace=FLIPKART&p%5B%5D=facets.brand%255B%255D%3DJIVO&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=VSE0UUVM5593_AD
  - img "Image"
- link "Image":
  - /url: /automotive-accessories/vehicle-body-covers/car-body-covers/fabtech~brand/pr?sid=1mt%2Caa4%2Choc&marketplace=FLIPKART&p%5B%5D=facets.brand%255B%255D%3DFabtech&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=072PKU7U0SDV_AD
  - img "Image"
- link "Image":
  - /url: /triggr-wukong-35db-anc-4-mic-enc-dual-pairing-60h-battery-monkey-king-design-v6-0-bluetooth-gaming/p/itm807e3e6847070?pid=ACCHQ5UFRJH3JZFU&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=RY5ZFPM95N32_AD
  - img "Image"
- link "Image":
  - /url: /vehicles/bikes-scooters/~cs-i1g6e78gur/pr?sid=7dk%2C0aj&collection-tab-name=Hero+Xreme+125R&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=2RM87SRDFT5B_AD
  - img "Image"
- link "Image":
  - /url: /0pm/~cs-4mg3oo66g0/pr?sid=0pm&collection-tab-name=Boat_PA&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=K31DUDO82UDW_AD
  - img "Image"
- link "Image":
  - /url: /beauty-and-grooming/~cs-ztpql9whpw/pr?sid=g9b&collection-tab-name=Cetaphil+Sun+Mois&pageCriteria=default&sort=recency_desc&p%5B%5D=facets.brand%255B%255D%3DCetaphil&param=62893&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=HK9VU1EW7M3L_AD
  - img "Image"
- link "Image":
  - /url: /clo/~cs-q0bmrprc3m/pr?sid=clo&collection-tab-name=yazole&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=NAWBJZOPOGFI_AD
  - img "Image"
- link "Image":
  - /url: /beauty-and-grooming/~cs-flmpbeudfl/pr?sid=g9b&collection-tab-name=visible+white&sort=recency_desc&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=EK1OBJ2FMZH5_AD
  - img "Image"
- button:
  - img
- text: Featured Brands
- link "Image":
  - /url: /vehicles/bikes-scooters/~cs-rtzt8pb8qf/pr?sid=7dk%2C0aj&collection-tab-name=Hero+destini+series&pageCriteria=default&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=084HHOBNQUPR_AD
  - img "Image"
- link "Image":
  - /url: /vehicles/bikes-scooters/~cs-oxxygv5i1d/pr?sid=7dk%2C0aj&collection-tab-name=Super+Splendor+XTEC+2.0&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=LCAE65BNQDFF_AD
  - img "Image"
- link "Image Credit Card":
  - /url: https://www.flipkart.com/fpg/cbc/store-page?productType=CC&utm_source=Allcat_OTA&utm_source_context=Allcat_nav&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIkNyZWRpdCBDYXJkIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D
  - img "Image"
  - text: Credit Card
- link "Image Flipkart EMI":
  - /url: https://www.flipkart.com/rv/fpg/cfa/ntb/ce?emiType=cfa-term-loan&productCode=CREDIT_MARKETPLACE&utmSource=ADS&utmContext=FKEMI_Nav&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIkZsaXBrYXJ0IEVNSSJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
  - img "Image"
  - text: Flipkart EMI
- link "Image Pay Later":
  - /url: https://www.flipkart.com/rv/fpg/bnpl?utmSource=fk-fpl107&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlBheSBMYXRlciJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
  - img "Image"
  - text: Pay Later
- link "Image Loans":
  - /url: https://www.flipkart.com/sumo-3p/pl/pages/journey?utm_source=Home_Page&utm_campaign=Nav_Base&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIkxvYW5zIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D
  - img "Image"
  - text: Loans
- link "Image Travel":
  - /url: https://www.flipkart.com/travel/flights?param=Travel-Program-NAV-Flights-booknow&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlRyYXZlbCJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
  - img "Image"
  - text: Travel
- link "Image Gift Cards":
  - /url: /gift-card-at-store?param=7654567&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIkdpZnQgQ2FyZHMiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19
  - img "Image"
  - text: Gift Cards
- link "Image 2 Wheelers":
  - /url: /7dk/0aj/~cs-l0abbrtwvr/pr?sid=7dk%2C0aj&collection-tab-name=Top+Deals+on+Bikes+and+Scooters&pageCriteria=default&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIjIgV2hlZWxlcnMiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19
  - img "Image"
  - text: 2 Wheelers
- link "Image Sell Phone":
  - /url: /reset-sell-store?param=3382&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlNlbGwgUGhvbmUiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19
  - img "Image"
  - text: Sell Phone
- link "Image Software":
  - /url: /elc-digital-games-software-at-store?ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlNvZnR3YXJlICYgR2FtZXMiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlNvZnR3YXJlIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D
  - img "Image"
  - text: Software
- link "Image SuperCoin":
  - /url: /supercoin?param=76523&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlN1cGVyQ29pbiJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
  - img "Image"
  - text: SuperCoin
- link "Image For GenZ":
  - /url: /ls-bsd-genz-men-noninline-at-store?param=5678765&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIkZvciBHZW5aIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D
  - img "Image"
  - text: For GenZ
- link "Image Originals":
  - /url: /flipkart-originals-large-at-store?ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIk9yaWdpbmFscyJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
  - img "Image"
  - text: Originals
- link "Image Pay":
  - /url: /flipkart-pay-at-store?ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlBheSJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
  - img "Image"
  - text: Pay
- link "Image Vouchers":
  - /url: /bv1-gift-card-at-store?param=4264&pageUID=1791823084665&param=787193&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlZvdWNoZXJzIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D
  - img "Image"
  - text: Vouchers
- link "Image Next Gen":
  - /url: /next-gen-brands-at-store?ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIk5leHQgR2VuIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D
  - img "Image"
  - text: Next Gen
- button:
  - img
- text: Hang on, loading content Flipkart - Your go-to place for Online Shopping +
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
    - /url: https://www.shopsy.in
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
  - text: "Social:"
  - link "Facebook":
    - /url: https://www.facebook.com/flipkart
    - img "Facebook"
  - link "Twitter":
    - /url: https://www.twitter.com/flipkart
    - img "Twitter"
  - link "YouTube":
    - /url: https://www.youtube.com/flipkart
    - img "YouTube"
  - link "Instagram":
    - /url: https://www.instagram.com/flipkart
    - img "Instagram"
  - text: "Registered Office Address:"
  - paragraph: Flipkart Internet Private Limited,
  - paragraph: Buildings Alyssa, Begonia &
  - paragraph: Clove Embassy Tech Village,
  - paragraph: Outer Ring Road, Devarabeesanahalli Village,
  - paragraph: Bengaluru, 560103,
  - paragraph: Karnataka, India
  - paragraph: "CIN : U51109KA2012PTC066107"
  - paragraph
  - paragraph:
    - text: "Telephone:"
    - link "044-45614700":
      - /url: tel:044-45614700
    - text: /
    - link "044-67415800":
      - /url: tel:044-67415800
  - img "Become a Seller"
  - link "Become a Seller":
    - /url: https://seller.flipkart.com/?utm_source=fkwebsite&utm_medium=websitedirect
  - img "Advertise"
  - text: Advertise
  - img "Gift Cards"
  - link "Gift Cards":
    - /url: /the-gift-card-store?otracker=footer_navlinks
  - img "Help Center"
  - link "Help Center":
    - /url: /helpcentre?otracker=footer_navlinks
  - text: © 2007-2026 Flipkart.com
  - img "Payment methods"
- contentinfo
```

# Test source

```ts
  1  | 
  2  | import { Page, expect } from '@playwright/test';
  3  | 
  4  | export class SearchPage {
  5  | 
  6  |   
  7  | 
  8  |   page: Page;
  9  | 
  10 |   constructor(page: Page) {
  11 |     this.page = page;
  12 |   }
  13 | 
  14 |   // Product locator
  15 |   getProductLink(productName: string) {
  16 |     return this.page.locator('a').filter({
  17 |       hasText: productName
  18 |     }).first();
  19 |   }
  20 | 
  21 |   // Search product
  22 |   async searchProduct(productName: string) {
  23 | 
  24 |     console.log('Searching for:', productName);
  25 | 
  26 |     const searchBox = this.page.locator('input[name="q"]:not([readonly])');
  27 | 
  28 |     await expect(searchBox).toBeVisible();
  29 | 
  30 |     await searchBox.fill(productName);
  31 | 
  32 |     await searchBox.press('Enter');
  33 | 
> 34 |     await expect(this.page).toHaveURL(/search/i);
     |                             ^ Error: expect(page).toHaveURL(expected) failed
  35 | 
  36 |     console.log('Search results loaded');
  37 |   }
  38 | 
  39 |   // Verify search result
  40 |   async verifySearchResult(productName: string) {
  41 | 
  42 |     const productLink = this.getProductLink(productName);
  43 | 
  44 |     await expect(productLink).toBeVisible({
  45 |       timeout: 20000
  46 |     });
  47 | 
  48 |     console.log(productName, 'search result is visible');
  49 |   }
  50 | 
  51 |   // Select product
  52 |   async selectProduct(productName: string) {
  53 | 
  54 |     const productLink = this.getProductLink(productName);
  55 | 
  56 |     await expect(productLink).toBeVisible({
  57 |       timeout: 20000
  58 |     });
  59 | 
  60 |     const productUrl = await productLink.getAttribute('href');
  61 | 
  62 |     if (!productUrl) {
  63 |       throw new Error(`No product URL found for "${productName}"`);
  64 |     }
  65 | 
  66 |     await this.page.goto(new URL(productUrl, this.page.url()).toString());
  67 | 
  68 |     await expect(this.page).toHaveURL(/\/p\//);
  69 | 
  70 |     console.log('Product opened successfully');
  71 |   }
  72 | 
  73 |   // Check product availability
  74 |   async isProductAvailable(productName: string) {
  75 | 
  76 |     const productLink = this.getProductLink(productName);
  77 | 
  78 |     if (await productLink.isVisible().catch(() => false)) {
  79 | 
  80 |       console.log(productName, 'product is available');
  81 | 
  82 |       return true;
  83 |     }
  84 | 
  85 |     console.log(productName, 'product is not available');
  86 | 
  87 |     return false;
  88 |   }
  89 | }
  90 | 
```