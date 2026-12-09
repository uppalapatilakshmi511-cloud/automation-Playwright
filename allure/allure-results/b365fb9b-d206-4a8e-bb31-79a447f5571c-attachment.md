# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\flipkart\flipkart-endtoend.spec.ts >> Flipkart login and product search >> Search products, add available products and verify cart
- Location: tests\ui\flipkart\flipkart-endtoend.spec.ts:83:3

# Error details

```
Error: locator.click: Error: strict mode violation: getByTitle('Login') resolved to 2 elements:
    1) <a title="Login" class="RROb6c" href="/login?ret=/" aria-haspopup="true">…</a> aka getByTitle('Login').first()
    2) <a title="Login" class="AOtQUx BseBiK" href="login?ret=%2F&entryPage=HEADER_ACCOUNT&sourceContext=Header:HomePage">…</a> aka getByTitle('Login').nth(1)

Call log:
  - waiting for getByTitle('Login')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e13]:
    - generic [ref=e16]:
      - generic [ref=e23]:
        - generic [ref=e25]:
          - img "Image" [ref=e28]
          - img "Image" [ref=e31]
        - link [ref=e33] [cursor=pointer]:
          - /url: /flights-travel-uhp-at-store?marketplace=FKT
          - img "Image" [ref=e36]
          - img "Image" [ref=e39]
      - generic [ref=e47]:
        - generic [ref=e48]: Location not set
        - generic [ref=e53]: Select delivery location
    - generic [ref=e58]:
      - generic [ref=e60]:
        - generic [ref=e72]:
          - link [ref=e79] [cursor=pointer]:
            - /url: /womens-ethnic-sets/~cs-gfa76itvgr/pr?sid=clo%2Ccfv%2Citg%2Ctys&collection-tab-name=kurtsets&sort=popularity&p%5B%5D=facets.discount_range_v1%255B%255D%3D60%2525%2Bor%2Bmore&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiSUFEIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fX19fQ%3D%3D&nnc=TSRWY4P9W7NC_IAD
            - img "Image" [ref=e82]
          - link [ref=e89] [cursor=pointer]:
            - /url: /j9e/abm/8qx/~cs-qiglbvd4jb/pr?sid=j9e%2Cabm%2C8qx&collection-tab-name=Selected+top+sellers&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiSUFEIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fX19fQ%3D%3D&nnc=IG4ALVIZOTDE_IAD
            - img "Image" [ref=e92]
          - link [ref=e99] [cursor=pointer]:
            - /url: /nothing-phone-4a-white-128-gb/p/itm47712249513d4?pid=MOBHQENATV85KYCZ&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=L7I2968NOKBF_AD
            - img "Image" [ref=e102]
          - link [ref=e109] [cursor=pointer]:
            - /url: /samsung-galaxy-s26-5g-iwit-cobalt-violet-512-gb/p/itm13cd541fb67fe?pid=MOBHHY6NHHQDRKTY&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=S94M7QJG8ZF1_AD
            - img "Image" [ref=e112]
          - link [ref=e119] [cursor=pointer]:
            - /url: /samsung-crystal-4k-vision-ai-108-cm-43-inch-ultra-hd-4k-led-smart-tizen-tv-2026-30w-speakers-upscaling-hdr-10-football-mode-voice-assistance-remote-control-purcolor-slim-look-knox-security-150-free-channels/p/itm65659ce812c21?pid=TVSHMHKP5GFWZFAZ&marketplace=FLIPKART&lid=LSTTVSHMHKP5GFWZFAZZ6EXGH&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=ERBAAJJ2LWNE_AD
            - img "Image" [ref=e122]
          - link [ref=e129] [cursor=pointer]:
            - /url: /mivi-one-5g-green-128-gb/p/itm596121720eed0?pid=MOBHR3ZPGHBTGAUG&marketplace=FLIPKART&lid=LSTMOBHR3ZPGHBTGAUG0YU7DT&fm=organic&pageUID=1796384229514&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=UL1LU6AGF9CF_AD
            - img "Image" [ref=e132]
          - link [ref=e139] [cursor=pointer]:
            - /url: /laptops/~cs-a43bhzbdex/pr?sid=6bo%2Cb5g&collection-tab-name=Laptops&sort=price_asc&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=5XJCX56HVL3T_AD
            - img "Image" [ref=e142]
          - link [ref=e149] [cursor=pointer]:
            - /url: /televisions/~cs-ghemp1vvaa/pr?sid=ckf%2Cczl&collection-tab-name=TCL+T89D+TVs&sort=price_asc&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=OK978NVQX6JX_AD
            - img "Image" [ref=e152]
          - link [ref=e159] [cursor=pointer]:
            - /url: /televisions/~cs-bvnjap7h4h/pr?sid=ckf%2Cczl&collection-tab-name=LG+Nano+4K&sort=price_asc&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=CRQC84CNVGU8_AD
            - img "Image" [ref=e162]
          - link [ref=e169] [cursor=pointer]:
            - /url: /laptops/~cs-djjxkjhrpk/pr?sid=6bo%2Cb5g&collection-tab-name=Laptops&sort=price_asc&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=8K90IFREH3VX_AD
            - img "Image" [ref=e172]
        - generic [ref=e190]:
          - generic [ref=e194]:
            - img "Image" [ref=e197]
            - generic [ref=e198]: Popular nearby
          - generic [ref=e204]:
            - link "Image Sale Upto.90% off" [ref=e209] [cursor=pointer]:
              - /url: /mens-footwear/mens-sports-shoes/pr?sid=osp%2Ccil%2C1cu&p%5B%5D=facets.brand%255B%255D%3DWELDONE&sort=popularity&p%5B%5D=facets.brand%255B%255D%3DHOTSTYLE&p%5B%5D=facets.brand%255B%255D%3DBRUTON&p%5B%5D=facets.brand%255B%255D%3DCOOPERWINGS&p%5B%5D=facets.brand%255B%255D%3DFree%2BKicks&p%5B%5D=facets.brand%255B%255D%3Djootiyapa&p%5B%5D=facets.brand%255B%255D%3DPennen&p%5B%5D=facets.brand%255B%255D%3DBOKZZON&p%5B%5D=facets.brand%255B%255D%3DSPOTWALK&p%5B%5D=facets.brand%255B%255D%3DXppo&p%5B%5D=facets.brand%255B%255D%3DWINGSCRAFT&p%5B%5D=facets.brand%255B%255D%3DTrendmode&p%5B%5D=facets.brand%255B%255D%3DANGO&p%5B%5D=facets.brand%255B%255D%3DBirde&p%5B%5D=facets.brand%255B%255D%3DPennon&p%5B%5D=facets.brand%255B%255D%3DLNT%2BFASHION&p%5B%5D=facets.brand%255B%255D%3Dhouse%2Bof%2Bcommon&p%5B%5D=facets.brand%255B%255D%3DHotspot&p%5B%5D=facets.brand%255B%255D%3DDRACKFOOT&p%5B%5D=facets.brand%255B%255D%3DSKYMORE&p%5B%5D=facets.brand%255B%255D%3DNOBELITE&p%5B%5D=facets.brand%255B%255D%3Daadi&p%5B%5D=facets.brand%255B%255D%3DCamfoot&p%5B%5D=facets.brand%255B%255D%3DURBANBOX&p%5B%5D=facets.brand%255B%255D%3DLEATHERKRAFT&p%5B%5D=facets.brand%255B%255D%3DFASH%2BN%2BFOOT&p%5B%5D=facets.brand%255B%255D%3DWorld%2BWear%2BFootwear&p%5B%5D=facets.brand%255B%255D%3DCALCADOS&p%5B%5D=facets.brand%255B%255D%3DSender&p%5B%5D=facets.brand%255B%255D%3DAxter&p%5B%5D=facets.brand%255B%255D%3DGREVON&p%5B%5D=facets.brand%255B%255D%3DJut%2BFire&p%5B%5D=facets.brand%255B%255D%3DRoamra&p%5B%5D=facets.brand%255B%255D%3DSCLERE&p%5B%5D=facets.brand%255B%255D%3DSHOEFLY&p%5B%5D=facets.brand%255B%255D%3DAircum&p%5B%5D=facets.brand%255B%255D%3DA-CLASS&p%5B%5D=facets.brand%255B%255D%3DROASTER&p%5B%5D=facets.brand%255B%255D%3DKANEGGYE&p%5B%5D=facets.brand%255B%255D%3DJOSMOS&p%5B%5D=facets.brand%255B%255D%3DGenial&p%5B%5D=facets.brand%255B%255D%3DBegone&p%5B%5D=facets.brand%255B%255D%3DMagnolia&p%5B%5D=facets.brand%255B%255D%3DELASA&p%5B%5D=facets.brand%255B%255D%3DRoyal%2BCruzz&p%5B%5D=facets.brand%255B%255D%3DWALKAROO&p%5B%5D=facets.brand%255B%255D%3DKzaara&p%5B%5D=facets.brand%255B%255D%3DFootox&p%5B%5D=facets.brand%255B%255D%3DEarton&p%5B%5D=facets.brand%255B%255D%3Dontour&p%5B%5D=facets.brand%255B%255D%3DStride%2BUp&p%5B%5D=facets.brand%255B%255D%3DTR&p%5B%5D=facets.brand%255B%255D%3DTying&p%5B%5D=facets.brand%255B%255D%3DWOCMEC&p%5B%5D=facets.brand%255B%255D%3DVECHLO&p%5B%5D=facets.brand%255B%255D%3DWtrizak&p%5B%5D=facets.brand%255B%255D%3Dazalya&p%5B%5D=facets.brand%255B%255D%3DSIMATA&p%5B%5D=facets.brand%255B%255D%3DRapidBox&p%5B%5D=facets.brand%255B%255D%3DM7%2BBy%2BMetronaut&p%5B%5D=facets.brand%255B%255D%3DLANCER&p%5B%5D=facets.brand%255B%255D%3DDUNKASTON&p%5B%5D=facets.brand%255B%255D%3DFLIPJONES&p%5B%5D=facets.brand%255B%255D%3DDanma&p%5B%5D=facets.brand%255B%255D%3DGroofer&p%5B%5D=facets.brand%255B%255D%3DK%2527%2BFootlance&p%5B%5D=facets.brand%255B%255D%3DAirland&p%5B%5D=facets.brand%255B%255D%3DAirhype&p%5B%5D=facets.brand%255B%255D%3DAanbaan&param=5678&hpid=i4Iin6kmbhK-88OfkIHl7qp7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJVcHRvLjkwJSBvZmYiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19LCJoZXJvUGlkIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6Imhlcm9QaWQiLCJpbmZlcmVuY2VUeXBlIjoiUElEIiwidmFsdWUiOiJTSE9HRk1EVUhDSEQ2UUdLIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwidGl0bGUiOnsibXVsdGlWYWx1ZWRBdHRyaWJ1dGUiOnsia2V5IjoidGl0bGUiLCJpbmZlcmVuY2VUeXBlIjoiVElUTEUiLCJ2YWx1ZXMiOlsiU3BvcnRzIHNob2VzIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D
              - img "Image" [ref=e219]
              - generic [ref=e222]:
                - generic [ref=e223]: Sale
                - generic [ref=e224]: Upto.90% off
            - link "Image In Focus Now Special offer" [ref=e229] [cursor=pointer]:
              - /url: /all/~cs-395bf3e100c0cb6ca94d7b30adc663a5/pr?sid=0pm%2Cfcn%2C821%2Ca7x%2C2si&marketplace=FLIPKART&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJTcGVjaWFsIG9mZmVyIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fSwidGl0bGUiOnsibXVsdGlWYWx1ZWRBdHRyaWJ1dGUiOnsia2V5IjoidGl0bGUiLCJpbmZlcmVuY2VUeXBlIjoiVElUTEUiLCJ2YWx1ZXMiOlsiVHJ1ZSBXaXJlbGVzcyJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX0sImhlcm9QaWQiOnsic2luZ2xlVmFsdWVBdHRyaWJ1dGUiOnsia2V5IjoiaGVyb1BpZCIsImluZmVyZW5jZVR5cGUiOiJQSUQiLCJ2YWx1ZSI6IkFDQ0g2R1lDUTMyS0M4VFgiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19
              - img "Image" [ref=e239]
              - generic [ref=e242]:
                - generic [ref=e243]: In Focus Now
                - generic [ref=e244]: Special offer
            - link "Image Men’s Sandals & Floaters Under ₹199" [ref=e249] [cursor=pointer]:
              - /url: /mens-footwear/mens-sandals-floaters/pr?sid=osp%2Ccil%2Ce83&p%5B%5D=facets.price_range.from%3DMin&p%5B%5D=facets.price_range.to%3D199&hpid=CUJg85Dp-yR5oWAIP3TW1qp7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJVbmRlciDigrkxOTkiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19LCJoZXJvUGlkIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6Imhlcm9QaWQiLCJpbmZlcmVuY2VUeXBlIjoiUElEIiwidmFsdWUiOiJTTkRISFpLSEJYTUhRSFlZIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwidGl0bGUiOnsibXVsdGlWYWx1ZWRBdHRyaWJ1dGUiOnsia2V5IjoidGl0bGUiLCJpbmZlcmVuY2VUeXBlIjoiVElUTEUiLCJ2YWx1ZXMiOlsiQ3JhenkgRGVhbCJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
              - img "Image" [ref=e259]
              - generic [ref=e262]:
                - generic [ref=e263]: Men’s Sandals & Floaters
                - generic [ref=e264]: Under ₹199
            - link "Image Juta under ₹299 Under ₹299" [ref=e269] [cursor=pointer]:
              - /url: /mens-footwear/mens-casual-shoes/pr?sid=osp%2Ccil%2Ce1f&p%5B%5D=facets.price_range.from%3DMin&sort=popularity&p%5B%5D=facets.price_range.to%3D299&p%5B%5D=facets.brand%255B%255D%3Dhouse%2Bof%2Bcommon&p%5B%5D=facets.brand%255B%255D%3Daadi&p%5B%5D=facets.brand%255B%255D%3DRoyal%2BCruzz&p%5B%5D=facets.brand%255B%255D%3DKzaara&p%5B%5D=facets.brand%255B%255D%3DK%2527%2BFootlance&p%5B%5D=facets.brand%255B%255D%3DWave%2BWalker&p%5B%5D=facets.brand%255B%255D%3DBXXY&p%5B%5D=facets.brand%255B%255D%3DEL%2BPASO&p%5B%5D=facets.brand%255B%255D%3DFAUSTO&p%5B%5D=facets.brand%255B%255D%3DFITCOM&p%5B%5D=facets.brand%255B%255D%3DHUNDO%2BP&p%5B%5D=facets.brand%255B%255D%3DKraasa&p%5B%5D=facets.brand%255B%255D%3DKnoos&p%5B%5D=facets.brand%255B%255D%3DLEEPEETER&p%5B%5D=facets.brand%255B%255D%3DLabbin&p%5B%5D=facets.brand%255B%255D%3DVellinto&p%5B%5D=facets.brand%255B%255D%3DAlvery&p%5B%5D=facets.brand%255B%255D%3DALCAZO&p%5B%5D=facets.brand%255B%255D%3Dagadi&p%5B%5D=facets.brand%255B%255D%3DAanbaan&p%5B%5D=facets.brand%255B%255D%3DAramish&p%5B%5D=facets.brand%255B%255D%3DaRICS&p%5B%5D=facets.brand%255B%255D%3DArber%2BKenton&p%5B%5D=facets.brand%255B%255D%3Daristitch&p%5B%5D=facets.brand%255B%255D%3DARIWA&p%5B%5D=facets.brand%255B%255D%3Darjun%2Benterprises&p%5B%5D=facets.brand%255B%255D%3DAzzoken&p%5B%5D=facets.brand%255B%255D%3DAzzaro%2BBlack&p%5B%5D=facets.brand%255B%255D%3Dawakya&p%5B%5D=facets.brand%255B%255D%3DAVA&p%5B%5D=facets.brand%255B%255D%3DAura%2BWalk&p%5B%5D=facets.brand%255B%255D%3DAstro&p%5B%5D=facets.brand%255B%255D%3DBLASTAR&p%5B%5D=facets.brand%255B%255D%3DBlackyard&p%5B%5D=facets.brand%255B%255D%3DBestows&p%5B%5D=facets.brand%255B%255D%3DBELLION&p%5B%5D=facets.brand%255B%255D%3DBaxxico&p%5B%5D=facets.brand%255B%255D%3DBarton&p%5B%5D=facets.brand%255B%255D%3DBLENKO&p%5B%5D=facets.brand%255B%255D%3DBlue%2BBella&p%5B%5D=facets.brand%255B%255D%3DBlue%2BHorse&p%5B%5D=facets.brand%255B%255D%3DBRANDIGO&p%5B%5D=facets.brand%255B%255D%3DBrawo&p%5B%5D=facets.brand%255B%255D%3DBuxton&p%5B%5D=facets.brand%255B%255D%3DDESTA&p%5B%5D=facets.brand%255B%255D%3DDEEUCO&p%5B%5D=facets.brand%255B%255D%3DEkaaya&p%5B%5D=facets.brand%255B%255D%3DEmpeno&p%5B%5D=facets.brand%255B%255D%3DERIX&p%5B%5D=facets.brand%255B%255D%3DFaxian&p%5B%5D=facets.brand%255B%255D%3Dfenja&p%5B%5D=facets.brand%255B%255D%3DFlooristo&p%5B%5D=facets.brand%255B%255D%3DFOOT%2BN%2BTOE&p%5B%5D=facets.brand%255B%255D%3DHarie&p%5B%5D=facets.brand%255B%255D%3DGurchan&p%5B%5D=facets.brand%255B%255D%3DGroofer&p%5B%5D=facets.brand%255B%255D%3DGELLWOJ&p%5B%5D=facets.brand%255B%255D%3DG%2BL%2BTrend&p%5B%5D=facets.brand%255B%255D%3DJINDAL%2BENTERPRISES&p%5B%5D=facets.brand%255B%255D%3Djetfighter&p%5B%5D=facets.brand%255B%255D%3DBELLMANCO&p%5B%5D=facets.brand%255B%255D%3DDFR&p%5B%5D=facets.brand%255B%255D%3DMen%2527s%2BAvenue&p%5B%5D=facets.brand%255B%255D%3DProdigal&p%5B%5D=facets.brand%255B%255D%3Dpelle%2Balbero&p%5B%5D=facets.brand%255B%255D%3Drajeraj&p%5B%5D=facets.brand%255B%255D%3DRed%2BEleven&p%5B%5D=facets.brand%255B%255D%3DRimezs&p%5B%5D=facets.brand%255B%255D%3DRyko&p%5B%5D=facets.brand%255B%255D%3DSAN%2BFRISSCO&p%5B%5D=facets.brand%255B%255D%3DSHUAN&p%5B%5D=facets.brand%255B%255D%3DYUVRATO%2BBAXI&p%5B%5D=facets.brand%255B%255D%3DTRUE%2BVICTORY&p%5B%5D=facets.brand%255B%255D%3DThirsty%2BCrow&p%5B%5D=facets.brand%255B%255D%3DStroll&p%5B%5D=facets.brand%255B%255D%3DStepsoft&p%5B%5D=facets.brand%255B%255D%3DZixer&p%5B%5D=facets.brand%255B%255D%3DFASHION%2BVICTIM&p%5B%5D=facets.brand%255B%255D%3DFree%2BKicks&p%5B%5D=facets.brand%255B%255D%3DBRUTON&p%5B%5D=facets.brand%255B%255D%3Djootiyapa&p%5B%5D=facets.brand%255B%255D%3DHOTSTYLE&p%5B%5D=facets.brand%255B%255D%3DTrendmode&param=5678&hpid=cvW5j1f-TT7jf5GAmdWr3Kp7_Hsxr70nj65vMAAFKlc%3D&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJVbmRlciDigrkyOTkiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19LCJoZXJvUGlkIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6Imhlcm9QaWQiLCJpbmZlcmVuY2VUeXBlIjoiUElEIiwidmFsdWUiOiJTSE9HRFpDU1lLQzJHUU1LIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwidGl0bGUiOnsibXVsdGlWYWx1ZWRBdHRyaWJ1dGUiOnsia2V5IjoidGl0bGUiLCJpbmZlcmVuY2VUeXBlIjoiVElUTEUiLCJ2YWx1ZXMiOlsiQ2hlbHNlYSBib290cyJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
              - img "Image" [ref=e279]
              - generic [ref=e282]:
                - generic [ref=e283]: Juta under ₹299
                - generic [ref=e284]: Under ₹299
        - generic [ref=e291]:
          - generic [ref=e295]:
            - img "Image" [ref=e298]
            - generic [ref=e299]: Add to your wishlist
          - generic [ref=e305]:
            - link "Image Grab Now Top Rated" [ref=e310] [cursor=pointer]:
              - /url: /all/~cs-9bbd5a13a9a9437d9911f73ad2601f80/pr?sid=clo%2Cqvw%2Cz0g%2Cjbm&marketplace=FLIPKART&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJUb3AgUmF0ZWQiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19LCJ0aXRsZSI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ0aXRsZSIsImluZmVyZW5jZVR5cGUiOiJUSVRMRSIsInZhbHVlcyI6WyJUb3AgUmF0ZWQiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19LCJoZXJvUGlkIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6Imhlcm9QaWQiLCJpbmZlcmVuY2VUeXBlIjoiUElEIiwidmFsdWUiOiJKQ0tIR1ZIR1pZU0FCQUg0IiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fX19fQ%3D%3D
              - img "Image" [ref=e320]
              - generic [ref=e323]:
                - generic [ref=e324]: Grab Now
                - generic [ref=e325]: Top Rated
            - link "Image Best Deals Top Rated" [ref=e330] [cursor=pointer]:
              - /url: /all/~cs-934715cf5d797a2154965ea55f33907b/pr?sid=upp%2C5ix%2C01e&marketplace=FLIPKART&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJUb3AgUmF0ZWQiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19LCJ0aXRsZSI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ0aXRsZSIsImluZmVyZW5jZVR5cGUiOiJUSVRMRSIsInZhbHVlcyI6WyJUb3AgUmF0ZWQiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19LCJoZXJvUGlkIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6Imhlcm9QaWQiLCJpbmZlcmVuY2VUeXBlIjoiUElEIiwidmFsdWUiOiJDTlRHSFo2S0ZWWUdYVzNIIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fX19fQ%3D%3D
              - img "Image" [ref=e340]
              - generic [ref=e343]:
                - generic [ref=e344]: Best Deals
                - generic [ref=e345]: Top Rated
            - link "Image Most-loved Top Discount of the Sale" [ref=e350] [cursor=pointer]:
              - /url: /all/~cs-62bd87784d05282298824e53b1d4bc8c/pr?sid=tng%2Cfkw%2Cjyk&marketplace=FLIPKART&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJUb3AgRGlzY291bnQgb2YgdGhlIFNhbGUiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19LCJoZXJvUGlkIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6Imhlcm9QaWQiLCJpbmZlcmVuY2VUeXBlIjoiUElEIiwidmFsdWUiOiJNVFlIUEhSNVlBOUhIN1ZWIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwiZGlzY291bnRfcmFuZ2VfdjEiOnsicmFuZ2VWYWx1ZWRBdHRyaWJ1dGUiOnsia2V5IjoiZGlzY291bnRfcmFuZ2VfdjEiLCJpbmZlcmVuY2VUeXBlIjoiRkFDRVQiLCJtaW4iOjcwLjAsIm1heCI6bnVsbCwidmFsdWVUeXBlIjoiUkFOR0VfVkFMVUVEIn19LCJ0aXRsZSI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ0aXRsZSIsImluZmVyZW5jZVR5cGUiOiJUSVRMRSIsInZhbHVlcyI6WyJCYWJ5IE11c2ljYWwgVG95LCBtaW4uIDcwJSBvZmYiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19
              - img "Image" [ref=e360]
              - generic [ref=e363]:
                - generic [ref=e364]: Most-loved
                - generic [ref=e365]: Top Discount of the Sale
            - link "Image Most Loved Top Rated" [ref=e370] [cursor=pointer]:
              - /url: /all/~cs-08846a5d668befbbaea28557289788d4/pr?sid=tng%2C56a%2Cfq8%2Cgl8&marketplace=FLIPKART&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InZhbHVlQ2FsbG91dCI6eyJtdWx0aVZhbHVlZEF0dHJpYnV0ZSI6eyJrZXkiOiJ2YWx1ZUNhbGxvdXQiLCJpbmZlcmVuY2VUeXBlIjoiVkFMVUVfQ0FMTE9VVCIsInZhbHVlcyI6WyJUb3AgUmF0ZWQiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19LCJoZXJvUGlkIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6Imhlcm9QaWQiLCJpbmZlcmVuY2VUeXBlIjoiUElEIiwidmFsdWUiOiJSQ1RIQzdHM0daR1lRTU5VIiwidmFsdWVUeXBlIjoiU0lOR0xFX1ZBTFVFRCJ9fSwidGl0bGUiOnsibXVsdGlWYWx1ZWRBdHRyaWJ1dGUiOnsia2V5IjoidGl0bGUiLCJpbmZlcmVuY2VUeXBlIjoiVElUTEUiLCJ2YWx1ZXMiOlsiVG9wIFJhdGVkIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D
              - img "Image" [ref=e380]
              - generic [ref=e383]:
                - generic [ref=e384]: Most Loved
                - generic [ref=e385]: Top Rated
        - link [ref=e393] [cursor=pointer]:
          - /url: /buy-buy-sale-at-store?param=3782
          - img "Image" [ref=e399]
        - generic [ref=e406]:
          - generic [ref=e410]:
            - img "Image" [ref=e413]
            - generic [ref=e414]: Trends you may like
          - generic [ref=e420]:
            - link "Image Skeleton" [ref=e426] [cursor=pointer]:
              - /url: https://www.flipkart.com/all/~cs-2532e5c4ffb3303302c14d5b4506aebc/pr?sid=r18,f13&marketplace=FLIPKART
              - generic [ref=e427]:
                - img "Image" [ref=e435]
                - generic [ref=e438]: Skeleton
            - link "Image Rhinestone" [ref=e447] [cursor=pointer]:
              - /url: https://www.flipkart.com/all/~cs-bab86754a51a3b6edd8e17a09920ebcc/pr?sid=mcr&marketplace=FLIPKART
              - generic [ref=e448]:
                - img "Image" [ref=e459]
                - generic [ref=e462]: Rhinestone
            - link "Image Bohemian Decor" [ref=e471] [cursor=pointer]:
              - /url: https://www.flipkart.com/all/~cs-15791db66f95451a721f725a9f98e183/pr?sid=arb&marketplace=FLIPKART
              - generic [ref=e472]:
                - img "Image" [ref=e480]
                - generic [ref=e483]: Bohemian Decor
            - link "Image Baggy" [ref=e492] [cursor=pointer]:
              - /url: https://www.flipkart.com/all/~cs-e91e123b20fa6c605c1e8f6f43cfaa6d/pr?sid=clo,vua,e8g,kc7&marketplace=FLIPKART
              - generic [ref=e493]:
                - img "Image" [ref=e501]
                - generic [ref=e504]: Baggy
        - generic [ref=e514]:
          - generic [ref=e515]: In The Spotlight
          - generic [ref=e521]:
            - generic [ref=e522]:
              - link [ref=e527] [cursor=pointer]:
                - /url: /vehicles/bikes-scooters/~cs-oxxygv5i1d/pr?sid=7dk%2C0aj&collection-tab-name=Super+Splendor+XTEC+2.0&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=JBKFJHA9J1AN_AD
                - img "Image" [ref=e530]
              - link [ref=e535] [cursor=pointer]:
                - /url: /g9b/~cs-01ueqvm2k1/pr?sid=g9b&collection-tab-name=Denver+perfume&param=62894&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=4QKPQRNEPGSQ_AD
                - img "Image" [ref=e538]
              - link [ref=e543] [cursor=pointer]:
                - /url: /beauty-and-grooming/~cs-ztpql9whpw/pr?sid=g9b&collection-tab-name=Cetaphil+Sun+Mois&pageCriteria=default&sort=recency_desc&p%5B%5D=facets.brand%255B%255D%3DCetaphil&param=6289312&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=Z8VYK5Y5UHAM_AD
                - img "Image" [ref=e546]
              - link [ref=e551] [cursor=pointer]:
                - /url: /beauty-and-grooming/~cs-diwj61w4u6/pr?sid=g9b&collection-tab-name=O3%2B&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=E74U99C73XSG_AD
                - img "Image" [ref=e554]
              - link [ref=e559] [cursor=pointer]:
                - /url: /vehicles/bikes-scooters/~cs-0778c5fgo0/pr?sid=7dk%2C0aj&collection-tab-name=Hero+Pleasure+Series+&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=YPPI6LNZ6ZQC_AD
                - img "Image" [ref=e562]
              - link [ref=e567] [cursor=pointer]:
                - /url: /0pm/~cs-4mg3oo66g0/pr?sid=0pm&collection-tab-name=Boat_PA&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=K31DUDO82UDW_AD
                - img "Image" [ref=e570]
              - link [ref=e575] [cursor=pointer]:
                - /url: /food-products/edible-oil/jivo~brand/pr?sid=eat%2C18p&marketplace=FLIPKART&p%5B%5D=facets.brand%255B%255D%3DJIVO&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=VSE0UUVM5593_AD
                - img "Image" [ref=e578]
              - link [ref=e583] [cursor=pointer]:
                - /url: /clo/~cs-q0bmrprc3m/pr?sid=clo&collection-tab-name=yazole&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=NAWBJZOPOGFI_AD
                - img "Image" [ref=e586]
              - link [ref=e591] [cursor=pointer]:
                - /url: /automotive-accessories/vehicle-body-covers/car-body-covers/fabtech~brand/pr?sid=1mt%2Caa4%2Choc&marketplace=FLIPKART&p%5B%5D=facets.brand%255B%255D%3DFabtech&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=072PKU7U0SDV_AD
                - img "Image" [ref=e594]
              - link [ref=e599] [cursor=pointer]:
                - /url: /beauty-and-grooming/~cs-ztpql9whpw/pr?sid=g9b&collection-tab-name=Cetaphil+Sun+Mois&pageCriteria=default&sort=recency_desc&p%5B%5D=facets.brand%255B%255D%3DCetaphil&param=62893&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InNvdXJjZUNvbnRlbnRUeXBlIjp7InNpbmdsZVZhbHVlQXR0cmlidXRlIjp7ImtleSI6InNvdXJjZUNvbnRlbnRUeXBlIiwiaW5mZXJlbmNlVHlwZSI6IlNDVCIsInZhbHVlIjoiQUQiLCJ2YWx1ZVR5cGUiOiJTSU5HTEVfVkFMVUVEIn19fX19&nnc=HK9VU1EW7M3L_AD
                - img "Image" [ref=e602]
            - button [ref=e603]
        - generic [ref=e614]:
          - generic [ref=e615]:
            - link "Image Credit Card" [ref=e620] [cursor=pointer]:
              - /url: https://www.flipkart.com/fpg/cbc/store-page?productType=CC&utm_source=Allcat_OTA&utm_source_context=Allcat_nav&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIkNyZWRpdCBDYXJkIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D
              - img "Image" [ref=e623]
              - generic [ref=e624]: Credit Card
            - link "Image Flipkart EMI" [ref=e629] [cursor=pointer]:
              - /url: https://www.flipkart.com/rv/fpg/cfa/ntb/ce?emiType=cfa-term-loan&productCode=CREDIT_MARKETPLACE&utmSource=ADS&utmContext=FKEMI_Nav&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIkZsaXBrYXJ0IEVNSSJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
              - img "Image" [ref=e632]
              - generic [ref=e633]: Flipkart EMI
            - link "Image Pay Later" [ref=e638] [cursor=pointer]:
              - /url: https://www.flipkart.com/rv/fpg/bnpl?utmSource=fk-fpl107&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlBheSBMYXRlciJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
              - img "Image" [ref=e641]
              - generic [ref=e642]: Pay Later
            - link "Image Loans" [ref=e647] [cursor=pointer]:
              - /url: https://www.flipkart.com/sumo-3p/pl/pages/journey?utm_source=Home_Page&utm_campaign=Nav_Base&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIkxvYW5zIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D
              - img "Image" [ref=e650]
              - generic [ref=e651]: Loans
            - link "Image Travel" [ref=e656] [cursor=pointer]:
              - /url: https://www.flipkart.com/travel/flights?param=Travel-Program-NAV-Flights-booknow&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlRyYXZlbCJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
              - img "Image" [ref=e659]
              - generic [ref=e660]: Travel
            - link "Image Gift Cards" [ref=e665] [cursor=pointer]:
              - /url: /gift-card-at-store?param=7654567&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIkdpZnQgQ2FyZHMiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19
              - img "Image" [ref=e668]
              - generic [ref=e669]: Gift Cards
            - link "Image 2 Wheelers" [ref=e674] [cursor=pointer]:
              - /url: /7dk/0aj/~cs-l0abbrtwvr/pr?sid=7dk%2C0aj&collection-tab-name=Top+Deals+on+Bikes+and+Scooters&pageCriteria=default&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIjIgV2hlZWxlcnMiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19
              - img "Image" [ref=e677]
              - generic [ref=e678]: 2 Wheelers
            - link "Image Sell Phone" [ref=e683] [cursor=pointer]:
              - /url: /reset-sell-store?param=3382&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlNlbGwgUGhvbmUiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19
              - img "Image" [ref=e686]
              - generic [ref=e687]: Sell Phone
            - link "Image Software" [ref=e692] [cursor=pointer]:
              - /url: /elc-digital-games-software-at-store?ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlNvZnR3YXJlICYgR2FtZXMiXSwidmFsdWVUeXBlIjoiTVVMVElfVkFMVUVEIn19fX19&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlNvZnR3YXJlIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D
              - img "Image" [ref=e695]
              - generic [ref=e696]: Software
            - link "Image SuperCoin" [ref=e701] [cursor=pointer]:
              - /url: /supercoin?param=76523&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlN1cGVyQ29pbiJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
              - img "Image" [ref=e704]
              - generic [ref=e705]: SuperCoin
            - link "Image For GenZ" [ref=e710] [cursor=pointer]:
              - /url: /ls-bsd-genz-men-noninline-at-store?param=5678765&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIkZvciBHZW5aIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D
              - img "Image" [ref=e713]
              - generic [ref=e714]: For GenZ
            - link "Image Originals" [ref=e719] [cursor=pointer]:
              - /url: /flipkart-originals-large-at-store?ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIk9yaWdpbmFscyJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
              - img "Image" [ref=e722]
              - generic [ref=e723]: Originals
            - link "Image Pay" [ref=e728] [cursor=pointer]:
              - /url: /flipkart-pay-at-store?ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlBheSJdLCJ2YWx1ZVR5cGUiOiJNVUxUSV9WQUxVRUQifX19fX0%3D
              - img "Image" [ref=e731]
              - generic [ref=e732]: Pay
            - link "Image Vouchers" [ref=e737] [cursor=pointer]:
              - /url: /bv1-gift-card-at-store?param=4264&pageUID=1791823084665&param=787193&ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIlZvdWNoZXJzIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D
              - img "Image" [ref=e740]
              - generic [ref=e741]: Vouchers
            - link "Image Next Gen" [ref=e746] [cursor=pointer]:
              - /url: /next-gen-brands-at-store?ctx=eyJjYXJkQ29udGV4dCI6eyJhdHRyaWJ1dGVzIjp7InRpdGxlIjp7Im11bHRpVmFsdWVkQXR0cmlidXRlIjp7ImtleSI6InRpdGxlIiwiaW5mZXJlbmNlVHlwZSI6IlRJVExFIiwidmFsdWVzIjpbIk5leHQgR2VuIl0sInZhbHVlVHlwZSI6Ik1VTFRJX1ZBTFVFRCJ9fX19fQ%3D%3D
              - img "Image" [ref=e749]
              - generic [ref=e750]: Next Gen
          - button [ref=e751]
      - generic [ref=e755]: Hang on, loading content
      - generic [ref=e769]:
        - generic [ref=e770]: Flipkart - Your go-to place for Online Shopping
        - generic [ref=e771]: +
      - contentinfo [ref=e772]:
        - generic [ref=e774]:
          - generic [ref=e775]:
            - generic [ref=e776]:
              - generic [ref=e777]: ABOUT
              - link "Contact Us" [ref=e778] [cursor=pointer]:
                - /url: /helpcentre?otracker=footer_navlinks
              - link "About Us" [ref=e779] [cursor=pointer]:
                - /url: https://corporate.flipkart.net/corporate-home
              - link "Careers" [ref=e780] [cursor=pointer]:
                - /url: https://www.flipkartcareers.com/?otracker=footer_navlinks
              - link "Flipkart Stories" [ref=e781] [cursor=pointer]:
                - /url: http://stories.flipkart.com/?otracker=footer_navlinks
              - link "Press" [ref=e782] [cursor=pointer]:
                - /url: http://stories.flipkart.com/category/top-stories/news/
              - link "Corporate Information" [ref=e783] [cursor=pointer]:
                - /url: /corporate-information
            - generic [ref=e784]:
              - generic [ref=e785]: GROUP COMPANIES
              - link "Myntra" [ref=e786] [cursor=pointer]:
                - /url: https://www.myntra.com/
              - link "Cleartrip" [ref=e787] [cursor=pointer]:
                - /url: https://www.cleartrip.com/
              - link "Shopsy" [ref=e788] [cursor=pointer]:
                - /url: https://www.shopsy.in
            - generic [ref=e789]:
              - generic [ref=e790]: HELP
              - link "Payments" [ref=e791] [cursor=pointer]:
                - /url: /pages/payments
              - link "Shipping" [ref=e792] [cursor=pointer]:
                - /url: /pages/shipping
              - link "Cancellation & Returns" [ref=e793] [cursor=pointer]:
                - /url: /helpcentre?catalog=55c9c6edb000002e002c1701&view=CATALOG
              - link "FAQ" [ref=e794] [cursor=pointer]:
                - /url: /helpcentre?catalog=55c9c8e2b0000023002c1702&view=CATALOG
            - generic [ref=e795]:
              - generic [ref=e796]: CONSUMER POLICY
              - link "Cancellation & Returns" [ref=e797] [cursor=pointer]:
                - /url: /pages/returnpolicy?otracker=footer_navlinks
              - link "Terms Of Use" [ref=e798] [cursor=pointer]:
                - /url: /pages/terms?otracker=footer_navlinks
              - link "Security" [ref=e799] [cursor=pointer]:
                - /url: /pages/paymentsecurity?otracker=footer_navlinks
              - link "Privacy" [ref=e800] [cursor=pointer]:
                - /url: /pages/privacypolicy?otracker=footer_navlinks
              - link "Sitemap" [ref=e801] [cursor=pointer]:
                - /url: /sitemap?otracker=footer_navlinks
              - link "Grievance Redressal" [ref=e802] [cursor=pointer]:
                - /url: /pages/grievance-redressal-mechanism?otracker=footer_navlinks
              - link "EPR Compliance" [ref=e803] [cursor=pointer]:
                - /url: /pages/ewaste-compliance-tnc?otracker=footer_navlinks
              - link "FSSAI Food Safety Connect App" [ref=e804] [cursor=pointer]:
                - /url: https://fssai.gov.in/cms/food-safety-connect.php
              - link "Dark Pattern Self-Audit Certification" [ref=e805] [cursor=pointer]:
                - /url: https://static-assets-web.flixcart.com/apex-static/pdfs/declaration-fkn-dark-pattern-guidelines-4-1.pdf
            - generic [ref=e806]:
              - generic [ref=e807]: "Mail Us:"
              - generic [ref=e808]:
                - paragraph [ref=e809]: Flipkart Internet Private Limited,
                - paragraph [ref=e810]: Buildings Alyssa, Begonia &
                - paragraph [ref=e811]: Clove Embassy Tech Village,
                - paragraph [ref=e812]: Outer Ring Road, Devarabeesanahalli Village,
                - paragraph [ref=e813]: Bengaluru, 560103,
                - paragraph [ref=e814]: Karnataka, India
              - generic [ref=e815]: "Social:"
              - generic [ref=e816]:
                - link "Facebook" [ref=e818] [cursor=pointer]:
                  - /url: https://www.facebook.com/flipkart
                  - img "Facebook" [ref=e819]
                - link "Twitter" [ref=e821] [cursor=pointer]:
                  - /url: https://www.twitter.com/flipkart
                  - img "Twitter" [ref=e822]
                - link "YouTube" [ref=e824] [cursor=pointer]:
                  - /url: https://www.youtube.com/flipkart
                  - img "YouTube" [ref=e825]
                - link "Instagram" [ref=e827] [cursor=pointer]:
                  - /url: https://www.instagram.com/flipkart
                  - img "Instagram" [ref=e828]
            - generic [ref=e829]:
              - generic [ref=e830]: "Registered Office Address:"
              - generic [ref=e831]:
                - paragraph [ref=e832]: Flipkart Internet Private Limited,
                - paragraph [ref=e833]: Buildings Alyssa, Begonia &
                - paragraph [ref=e834]: Clove Embassy Tech Village,
                - paragraph [ref=e835]: Outer Ring Road, Devarabeesanahalli Village,
                - paragraph [ref=e836]: Bengaluru, 560103,
                - paragraph [ref=e837]: Karnataka, India
                - paragraph [ref=e838]: "CIN : U51109KA2012PTC066107"
                - paragraph
                - paragraph [ref=e839]:
                  - text: "Telephone:"
                  - link "044-45614700" [ref=e840] [cursor=pointer]:
                    - /url: tel:044-45614700
                  - text: /
                  - link "044-67415800" [ref=e841] [cursor=pointer]:
                    - /url: tel:044-67415800
          - generic [ref=e842]:
            - generic [ref=e843]:
              - img "Become a Seller" [ref=e844]
              - link "Become a Seller" [ref=e845] [cursor=pointer]:
                - /url: https://seller.flipkart.com/?utm_source=fkwebsite&utm_medium=websitedirect
            - generic [ref=e846]:
              - img "Advertise" [ref=e847]
              - generic "Advertise" [ref=e848]
            - generic [ref=e849]:
              - img "Gift Cards" [ref=e850]
              - link "Gift Cards" [ref=e851] [cursor=pointer]:
                - /url: /the-gift-card-store?otracker=footer_navlinks
            - generic [ref=e852]:
              - img "Help Center" [ref=e853]
              - link "Help Center" [ref=e854] [cursor=pointer]:
                - /url: /helpcentre?otracker=footer_navlinks
            - generic [ref=e855]: © 2007-2026 Flipkart.com
            - img "Payment methods"
  - contentinfo
  - generic [ref=e857]:
    - button "✕" [ref=e858] [cursor=pointer]
    - generic [ref=e860]:
      - generic [ref=e861]:
        - generic [ref=e862]: Login
        - paragraph [ref=e863]: Get access to your Orders, Wishlist and Recommendations
      - generic [ref=e866]:
        - generic [ref=e868]:
          - generic [ref=e869]: Log in for the best experience
          - generic [ref=e870]: Enter your phone number to continue
          - generic [ref=e871]:
            - button "+91" [ref=e872]
            - textbox "Phone Number" [active] [ref=e875]
            - generic: Phone Number
          - generic [ref=e876]:
            - paragraph
          - generic [ref=e877]:
            - paragraph
          - generic [ref=e878]: Use Email-ID
        - generic [ref=e881]:
          - text: By continuing, you confirm that you are above 18 years of age, and you agree to the Flipkart's
          - link "Terms of Use" [ref=e882] [cursor=pointer]:
            - /url: https://www.flipkart.com/pages/terms
          - text: and
          - link "Privacy Policy" [ref=e883] [cursor=pointer]:
            - /url: https://www.flipkart.com/pages/privacypolicy
        - button "Continue" [disabled] [ref=e886]
```

# Test source

```ts
  1  | 
  2  | import { Page, expect } from '@playwright/test';
  3  | 
  4  | export class LoginPage {
  5  | 
  6  |     page: Page;
  7  | 
  8  |     mobileNumberInput;
  9  |     
  10 |     constructor(page: Page) {
  11 | 
  12 |         this.page = page;
  13 | 
  14 |         // Mobile number locator
  15 |         this.mobileNumberInput = this.page.locator('input[type="tel"]');
  16 |     }
  17 | 
  18 |     // Open Flipkart homepage
  19 |     async openHomePage() {
  20 | 
  21 |         await this.page.goto('https://www.flipkart.com/');
  22 | 
  23 |         console.log('Homepage opened');
  24 |     }
  25 | 
  26 |     // Click Login button
  27 |     async clickLogin() {
  28 | 
> 29 |         await this.page.getByTitle('Login').click();
     |                                             ^ Error: locator.click: Error: strict mode violation: getByTitle('Login') resolved to 2 elements:
  30 | 
  31 |         await expect(this.mobileNumberInput).toBeVisible();
  32 |     }
  33 | 
  34 |     // Enter mobile number
  35 |     async fillMobileNumber(mobileNumber: string) {
  36 | 
  37 |         await expect(this.mobileNumberInput).toBeVisible();
  38 | 
  39 |         await this.mobileNumberInput.fill(mobileNumber);
  40 |     }
  41 | 
  42 |     // Complete mobile number entry
  43 |     async enterMobileNumber(mobileNumber: string) {
  44 | 
  45 |         await this.clickLogin();
  46 | 
  47 |         await this.fillMobileNumber(mobileNumber);
  48 | 
  49 |         await this.page.getByRole('button', {
  50 |             name: /continue|request otp/i
  51 |         }).click();
  52 | 
  53 |         console.log('Mobile number entered successfully');
  54 |     }
  55 | 
  56 |     // Wait for manual OTP verification to complete in the browser.
  57 |     async enterOtpManually() {
  58 | 
  59 |         console.log(
  60 |             'Complete the OTP verification in the browser'
  61 |         );
  62 | 
  63 |         await this.page.getByTitle('Login').waitFor({
  64 |             state: 'hidden',
  65 |             timeout: 0
  66 |         });
  67 | 
  68 |         console.log('Manual OTP verification completed');
  69 |     }
  70 | 
  71 |     async closeLoginPopupIfVisible() {
  72 |         const closeButton = this.page
  73 |             .getByRole('button', { name: 'Close' })
  74 |             .or(this.page.locator('button._2KpZ6l._2doB4z'));
  75 | 
  76 |         if (await closeButton.isVisible().catch(() => false)) {
  77 |             await closeButton.click();
  78 |         }
  79 |     }
  80 | }
  81 | 
```