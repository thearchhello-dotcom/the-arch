import type { Edit } from "@/lib/types";

/**
 * THE EDITS
 * ==    ],
  },
  {
 * Newest first — the order here is the order they appear on /edits, so the top
 * of this list is what people see first.
 *
 * THREE OUTFITS PER EDIT — Baby, Girls, Boys — so every board covers everyone,
 * whichever child a reader has. Baby is deliberately not split by gender:
 * baby clothes are largely neutral, so two near-identical outfits would be
 * padding rather than coverage.
 *
 * It is also the bigger job: roughly four pieces per outfit means ~16 products
 * per edit. Build them one outfit at a time rather than trying to finish a
 * whole board in a sitting.
 *
 * Timing: Halloween is at the top because the stock is already in shops and
 * people are already buying. Then half term, then bonfire night. The rest are
 * angles rather than seasons — a price point, a category — so they can go out
 * in any order without looking out of step with the weather.
 *
 * Ideas tied to later in the year are parked in `data/future-edits.ts`.
 *
 * To publish a draft:
 *   1. Add the real pieces to data/products.ts (unique ids, real prices)
 *   2. List those ids in the `look` below
 *   3. Delete the `draft: true` line
 *   (A Canva board is optional — the edit draws itself from its palette.)
 */

export const edits: Edit[] = [
  {
    slug: "cool-kids-outfits",
    title: "The Cool Ones",
    searchTitle: "Cool everyday outfits for babies, toddlers and kids",
    draft: true,
    boardsFirst: true,
    intro: "I do a lot of cute on here, so these ten are for the ones who'd rather look cool: three for boys, three for girls and four for babies. Each outfit starts with one piece that does the showing off, then I've kept the rest easy around it. It's all from Next, apart from one pair of leopard jeggings from H&M that I couldn't leave out. The fleece is mine already: I've ordered it for my boys.",
    note: "Prices checked on 1 January, for the smallest sizes. Bigger ones cost a bit more. The fleece, the light blue jeans, the khaki trainers, the Oasis T-shirt, both pairs of high tops and the tan baby trainers are sale prices, so they may go back up or sell out. The biker jacket, the heart jacket and the Minnie T-shirt start at age 3. The baby pieces go up to age 2, apart from the clogs, which stop at 18 months, and the beanie, which goes up to 3.",
    pieceNotes: {
      "next-cko-cool-kids-club-set": "You get the joggers as well, so there are two outfits here really.",
      "next-cko-fish-and-chips-tshirt": "The seagull is wearing a cap. Obviously.",
      "next-w15720": "I've just ordered this one for my boys.",
      "next-khaki-suede-trainers": "We've already got these.",
      "next-cko-minnie-tshirt": "The big Minnie is on the back.",
      "next-cko-leopard-cherry-jacket": "I started with the cherry red zip and matched everything else to it.",
      "next-cko-baby-arches-set": "Little arches. I was always going to pick that one. You get a cream moon and stars set and a blue one in the pack too.",
      "next-converse-white-infant": "More than half the total, I know. Swap them for white trainers you've already got.",
    },
    instagram: "Ad | contains affiliate links\n\nIt says it on the back, so it must be true.\n\nFrom £46 for the lot:\nCool Kids Club sweatshirt and joggers £12\nCheckerboard trousers £11\nBlack beanie £5\nBlack trainers £18\n\nThe joggers come with the sweatshirt, so that's two outfits really. All from Next. Prices are for the smallest sizes, and bigger ones cost a bit more.\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#kidsstyle #toddlerstyle #nextkids #boymum #ukmum",
    pieceCaptions: [
      { label: "Varsity", caption: "Ad | contains affiliate links\n\nBig match energy. No match.\n\nFrom £61.50 for the lot:\nGreen varsity jacket £17\nStripe top £5\nLight blue wide jeans £7.50 in the sale\nWhite Converse £32\n\nGot white trainers already? Then it's £29.50. All from Next. Prices are for the smallest sizes, and bigger ones cost a bit more.\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#kidsstyle #toddlerstyle #nextkids #varsityjacket #ukmum" },
      { label: "Bright Fleece", caption: "Ad | contains affiliate links\n\nI've just ordered this fleece for my boys. We've already got the trainers, so it was only a matter of time.\n\nFrom £42.50 for the lot:\nBright zip up fleece £10 in the sale\nFish and chips T-shirt £5.50\nBlack cargo jeans £12\nCheck beanie £6\nKhaki suede trainers £9 in the sale\n\nAll from Next. Prices are for the smallest sizes, and bigger ones cost a bit more.\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#kidsstyle #toddlerstyle #nextkids #boymum #ukmum" },
      { label: "Biker", caption: "Ad | contains affiliate links\n\nShe's with the band.\n\nFrom £55.50 for the lot:\nBlack biker jacket £29\nOasis T-shirt £4.50 in the sale\nWide leg jeans £12\nWhite high tops £10 in the sale\n\nAll from Next. Prices are for the smallest sizes, from age 3 for the jacket, and bigger ones cost a bit more.\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#kidsstyle #girlsstyle #nextkids #oasis #ukmum" },
      { label: "Leopard Cherry", caption: "Ad | contains affiliate links\n\nLeopard print and cherries. Neither of them is being subtle.\n\nFrom £59 for the lot:\nLeopard borg jacket £35\nStripe top £5\nCherry denim skirt £11\nSpotty high tops £8 in the sale\n\nAll from Next. Prices are for the smallest sizes, and bigger ones cost a bit more.\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#kidsstyle #girlsstyle #nextkids #leopardprint #ukmum" },
      { label: "Hearts and Leopard", caption: "Ad | contains affiliate links\n\nHearts, leopard print and Minnie. She couldn't pick one either.\n\nFrom £79.99 for the lot:\nHeart denim jacket £26\nMinnie T-shirt £15\nLeopard wide leg jeggings £9.99\nBlack lace up boots £29\n\nThe jeggings are H&M and the rest is Next. Prices are for the smallest sizes, from age 3 for the jacket and T-shirt, and bigger ones cost a bit more.\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#kidsstyle #girlsstyle #nextkids #hmkids #ukmum" },
      { label: "Baby Arches", caption: "Ad | contains affiliate links\n\nA baby outfit covered in little arches. I was always going to pick that one.\n\nThe set is a pack of three outfits, so you get a cream moon and stars one and a blue one as well. I've added a checkerboard jacket, a knitted beanie and fur-lined clogs.\n\nFrom £67 for everything, all from Next. Prices are for the smallest sizes, and bigger ones cost a bit more.\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#babyoutfit #babystyle #nextbaby #babyclothes #ukmum" },
      { label: "Baby Stripes", caption: "Ad | contains affiliate links\n\nDungarees, stripes and a big borg jacket.\n\nFrom £48 for the lot:\nCharcoal dungarees and stripy bodysuit £18\nChocolate borg jacket £17\nTwo knitted beanies £10\nTan trainers £3 in the sale\n\nAll from Next. Prices are for the smallest sizes, and bigger ones cost a bit more.\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#babyoutfit #babystyle #nextbaby #babyclothes #ukmum" },
      { label: "Baby Leopard", caption: "Ad | contains affiliate links\n\nOne leopard print, and everything else plain.\n\nFrom £44 for the lot:\nLeopard dungarees and white bodysuit £17\nCream fleece jacket £14\nPom beanie £6\nWhite trainers £7\n\nAll from Next. Prices are for the smallest sizes, and bigger ones cost a bit more.\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#babyoutfit #babygirlstyle #nextbaby #babyclothes #ukmum" },
      { label: "Milk Club", caption: "Ad | contains affiliate links\n\nMilk Club. Babies only.\n\nFrom £49 for the lot:\nPink sweat top and stripy joggers £13\nCaramel borg jacket £17\nDouble pom beanie £8\nFur-lined clogs £11\n\nAll from Next. Prices are for the smallest sizes, and bigger ones cost a bit more.\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#babyoutfit #babygirlstyle #nextbaby #babyclothes #ukmum" },
    ],
    season: "Winter 2027",
    boardImage: "/edits/cool-kids-outfits-board-1.png",
    moreBoards: ["/edits/cool-kids-outfits-board-2.png", "/edits/cool-kids-outfits-board-3.png", "/edits/cool-kids-outfits-board-4.png", "/edits/cool-kids-outfits-board-5.png", "/edits/cool-kids-outfits-board-6.png", "/edits/cool-kids-outfits-board-7.png", "/edits/cool-kids-outfits-board-8.png", "/edits/cool-kids-outfits-board-9.png", "/edits/cool-kids-outfits-board-10.png"],
    cardImage: "/edits/cool-kids-outfits-card.png",
    shareImage: "/edits/cool-kids-outfits-share.png",
    palette: ["#F4B42E", "#E25C38", "#7EB2D6", "#F080AA"],
    description:
      "Three cool outfits for boys, three for girls and four for babies: varsity, checkerboard, a bright fleece, a biker jacket and plenty of leopard print. Every piece linked and every outfit added up.",
    looks: [
      { label: "Cool Kids Club", ages: "Boys", productIds: ["next-cko-cool-kids-club-set", "next-checkerboard-trousers", "next-cko-black-beanie", "next-black-trainers"] },
      { label: "Varsity", ages: "Boys", productIds: ["next-cko-green-varsity-jacket", "next-stripe-rib-tshirt", "next-cko-light-blue-wide-jeans", "next-converse-white-infant"] },
      { label: "Bright Fleece", ages: "Boys", productIds: ["next-w15720", "next-cko-fish-and-chips-tshirt", "next-black-cargos", "next-cko-check-beanie", "next-khaki-suede-trainers"] },
      { label: "Biker", ages: "Girls", productIds: ["next-cko-black-biker-jacket", "next-cko-oasis-tshirt", "next-cko-mid-blue-wide-jeans", "next-white-hightops"] },
      { label: "Leopard Cherry", ages: "Girls", productIds: ["next-cko-leopard-cherry-jacket", "next-stripe-rib-tshirt", "next-cko-cherry-denim-skirt", "next-w12761"] },
      { label: "Hearts and Leopard", ages: "Girls", productIds: ["next-cko-denim-heart-jacket", "next-cko-minnie-tshirt", "hm-cko-leopard-wide-jeggings", "next-cko-black-lace-up-boots"] },
      { label: "Baby Arches", ages: "Baby", productIds: ["next-cko-baby-arches-set", "next-cko-baby-checkerboard-jacket", "next-cko-baby-nep-beanie", "next-cko-baby-clogs"] },
      { label: "Baby Stripes", ages: "Baby", productIds: ["next-cko-baby-charcoal-dungarees", "next-cko-baby-chocolate-borg-jacket", "next-cko-baby-beanies-2-pack", "next-cko-baby-tan-trainers"] },
      { label: "Baby Leopard", ages: "Baby", productIds: ["next-cko-baby-leopard-dungarees", "next-cko-baby-ecru-fleece-jacket", "next-cko-baby-cream-pom-beanie", "next-cko-baby-white-trainers"] },
      { label: "Milk Club", ages: "Baby", productIds: ["next-cko-baby-milk-club-set", "next-cko-baby-caramel-borg-jacket", "next-cko-baby-double-pom-beanie", "next-cko-baby-clogs"] },
    ],
  },
  {
    slug: "first-wardrobe",
    title: "The First Wardrobe",
    searchTitle: "Newborn first wardrobe: what to buy",
    published: "2027-01-02",
    updated: "2027-01-02",
    instagram: "Ad | contains affiliate links\n\nA baby's whole first wardrobe, all added up. I've done three.\n\nLittle Star: moons, stars and a bit of lilac, £117.00.\nLittle Bear: blue stripes and bears, with my favourite pramsuit, £147.59.\nLittle Highland: Highland cows and cosy browns, £109.49.\n\nSleepsuits, muslins, a blanket and a pramsuit in every one. If your baby isn't due in the cold, leave the pramsuit out and they start from £91.49.\n\nTotals are for the lowest priced size, and some pieces are in the sale.\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#newbornclothes #newbornessentials #babyclothes #ukmum #thearchedits",
    tiktok: "Ad | contains affiliate links\nA newborn's whole first wardrobe, added up. Highland cows £109.49, moons and stars £117.00, bears £147.59, in the lowest priced sizes.\n\nStyled by me in Cumbria\n\n#newbornclothes #newbornessentials #babyclothes #ukmum",
    tiktokHook: "A newborn's whole first wardrobe, from £109.49",
    pins: [
      { label: "Little Star", title: "Moon and star newborn wardrobe, from £117.00", description: "Ad: A baby girl's first wardrobe of moons, stars and a bit of lilac. Space sleepsuits, star rompers, a lilac cardigan, hat and booties, a heart print pramsuit, muslins and a moon blanket. From £117.00 all in, or £92.00 without the pramsuit.", tags: "newborn essentials, baby girl clothes, newborn wardrobe, star baby clothes, first baby" },
      { label: "Little Bear", title: "Bear newborn wardrobe, from £147.59", description: "Ad: A baby boy's first wardrobe of blue stripes and bears. Seven sleepsuits, a bear cardigan, a grey knitted set, a pom pom hat, a blue stripe borg pramsuit, muslins and a knitted blanket. From £147.59 all in, or £125.59 without the pramsuit.", tags: "newborn essentials, baby boy clothes, newborn wardrobe, bear baby clothes, first baby" },
      { label: "Little Highland", title: "Highland cow newborn wardrobe, from £109.49", description: "Ad: A neutral first wardrobe of Highland cows and cosy browns. Sleepsuits, a bodysuit, hat, bibs, socks, a brown fleece pramsuit, muslins and a knitted blanket. From £109.49 all in, or £91.49 without the pramsuit.", tags: "newborn essentials, neutral baby clothes, newborn wardrobe, highland cow baby, first baby" },
    ],
    intro: "I wanted to see a newborn's whole first wardrobe in one place, with one number at the bottom. So I've put three together: moons and stars, bears, and Highland cows. I picked one thing I loved for each and built the rest around it. Not due in the cold? The second total leaves out the pramsuit.",
    introLink: { text: "See how I styled the blue stripe pramsuit for the pram", href: "/edits/top-pick-blue-stripe-pramsuit" },
    note: "Prices checked on 2 January. A lot of the Next pieces cost a little more in bigger sizes, so I've added up the lowest price and shown the range on each one. The pink hat and booties, both sets of Jollein muslins, the moon blanket and the sky blue blanket are sale prices, so they may go back up. Both hats and the bear cardigan had sold out in the newborn size when I checked, so they start at up to 1 month. The pink star sleepsuits were down to sizes up to 3 months.",
    pieceNotes: {
      "nx-fw-space-sleepsuits": "I started with these and matched the lilac to them.",
      "nx-fw-heart-pramsuit": "I picked this for the colours.",
      "next-blue-stripe-pramsuit": "The one I'd pick for my boys, so I built this wardrobe around it.",
      "nx-fw-bear-cardigan": "The bear is on the back.",
      "nx-fw-hamish-sleepsuits": "I started with the cow and kept everything else cream and brown.",
      "mf-fw-caramel-blanket": "I chose caramel to go with the pramsuit.",
    },
    offer: "5% off the caramel Mabel & Fox blanket with code THEARCH. On orders over £30, one use per customer, not on sale items or furniture.",
    section: "outfits",
    season: "Winter 2026",
    boardImage: "/edits/first-wardrobe-board-1.png",
    moreBoards: ["/edits/first-wardrobe-board-2.png", "/edits/first-wardrobe-board-3.png"],
    cardImage: "/edits/first-wardrobe-card.png",
    shareImage: "/edits/first-wardrobe-share.png",
    palette: ["#6B5590", "#3F687C", "#8F5A33", "#F7F1E3"],
    description:
      "Three first wardrobes for a newborn: moons and stars, bears, and Highland cows. Sleepsuits, muslins, a blanket, a pramsuit and the bits in between, every piece linked and the whole lot added up.",
    looks: [
      { label: "Little Star", ages: "Newborn to 3 months", noun: "wardrobe", alsoTotal: { label: "Without the pramsuit", leaveOut: ["nx-fw-heart-pramsuit"] }, productIds: ["nx-fw-heart-pramsuit", "nx-fw-lilac-cardigan", "mp-fw-pink-hat-booties", "nx-fw-star-rompers", "nx-fw-space-sleepsuits", "mf-fw-moon-muslins", "mp-fw-moon-blanket"] },
      { label: "Little Bear", ages: "Newborn to 3 months", noun: "wardrobe", alsoTotal: { label: "Without the pramsuit", leaveOut: ["next-blue-stripe-pramsuit"] }, productIds: ["next-blue-stripe-pramsuit", "nx-fw-bear-cardigan", "mp-fw-blue-pom-pom-hat", "nx-fw-grey-knit-set", "nx-fw-bear-sleepsuits", "mf-fw-bear-muslins", "mf-ne-knitted-blanket-sky-blue"] },
      { label: "Little Highland", ages: "Newborn to 3 months", noun: "wardrobe", alsoTotal: { label: "Without the pramsuit", leaveOut: ["nx-fw-brown-fleece-pramsuit"] }, productIds: ["nx-fw-brown-fleece-pramsuit", "nx-fw-hamish-set", "nx-fw-hamish-socks", "nx-fw-hamish-bibs", "nx-fw-hamish-sleepsuits", "nx-fw-hamish-muslins", "mf-fw-caramel-blanket"] },
    ],
  },
  {
    slug: "starting-nursery",
    title: "Starting Nursery",
    ourList: true,
    listForChild: true,
    listSections: [
      { label: "The bag", productIds: ["mf-sn-backpack-forest-friends", "mf-sn-gym-bag-forest-friends", "mf-sn-wet-bag-blush-2-pack", "mf-ne-fox-cuddle-cloth"] },
      { label: "Food and drink", productIds: ["mf-sn-bento-lunchbox-forest-friends", "mf-sn-plastic-bottle-circus-show", "mf-sn-thermal-snack-bag-circus-show"] },
      { label: "The muddy bits", productIds: ["nx-sn-fox-wellies", "nx-sn-fox-hat-and-gloves"] },
      { label: "If there's a uniform", optional: true, productIds: ["nx-sn-uniform-polos", "nx-sn-uniform-trousers", "nx-sn-uniform-tights", "nx-sn-uniform-shoes", "nx-sn-uniform-undies-transport"] },
    ],
    choices: [
      { name: "The backpack", ids: ["mf-sn-backpack-forest-friends", "mf-sn-childrens-backpack-circus-show", "mf-sn-childrens-backpack-blossom-birds"] },
      { name: "The bag for spare clothes", ids: ["mf-sn-gym-bag-forest-friends", "mf-sn-fabric-drawstring-backpack-circus-show", "mf-sn-fabric-drawstring-backpack-blossom-birds"] },
      { name: "The cuddly", ids: ["mf-ne-fox-cuddle-cloth", "mf-sn-plush-lion-toy-gala"] },
      { name: "The lunchbox", ids: ["mf-sn-bento-lunchbox-forest-friends", "mf-sn-bento-lunch-box-circus-show", "mf-sn-bento-lunch-box-blossom-birds"] },
      { name: "The water bottle", ids: ["mf-sn-plastic-bottle-circus-show", "mf-sn-plastic-bottle-blossom-birds"] },
      { name: "The snack bag or pots", ids: ["mf-sn-thermal-snack-bag-circus-show", "mf-sn-lunch-box-set-blossom-birds-3-pack"] },
      { name: "Trousers or skirts", ids: ["nx-sn-uniform-trousers", "nx-sn-uniform-skirts"] },
      { name: "The shoes", ids: ["nx-sn-uniform-shoes", "nx-sn-uniform-trainers", "nx-sn-uniform-mary-janes"] },
      { name: "The undies", ids: ["nx-sn-uniform-undies-transport", "nx-sn-uniform-undies-fruit"] },
    ],
    printExtras: ["name labels or a laundry pen", "two spare sets of clothes", "spare socks", "warm coat with a hood", "puddlesuit", "bib", "snack for the way home", "nappies, wipes and cream", "spare pants if potty training", "blanket if they nap", "their usual milk"],
    printAsk: ["Is there a uniform?", "Do they do lunch?", "Are nappies included?", "Who do I give medicine to?", "Can the cuddly stay?"],
    printNote: "It has the rest of the tick list on too, like name labels, spare clothes and nappies, and what to ask your nursery.",
    searchTitle: "Nursery bag checklist: what to pack",
    intro: "This is the list I'd want before the first drop-off: a backpack they can carry, two full changes of clothes, a wet bag for the mucky ones, a water bottle, wellies, a hat and gloves, and their favourite cuddly. Then I picked three bags, each with one theme all the way through, and two plain uniforms for the nurseries that have one. Tick off what you've got further down, and there's a free printable of your own list, with a few things to ask your nursery.",
    note: "Prices checked on 30 December. The lion and the fox hat are sale prices, so they may go back up. The uniform totals are for the smallest sizes, from age 3, and bigger ones cost a bit more. Ask your nursery what they wear before you buy it, and if they have their own jumper. There's no fox bottle in this lot, so I'd use one you've already got. Put a name on everything. Everything.",
    offer: "5% off the full price Mabel & Fox pieces with code THEARCH. On orders over £30, one use per customer, not on sale items or furniture. In a hurry? Mabel & Fox say Priority orders (£7.95) placed before 12pm, Monday to Friday, go out within one working day.",
    published: "2026-12-30",
    updated: "2026-12-30",
    pieceNotes: {
      "mf-sn-gym-bag-forest-friends": "I'd put the spare clothes in this one, so they're easy to find.",
      "nx-sn-fox-hat-and-gloves": "It comes in 3 months to 6 years. The gloves have faces too.",
      "nx-sn-uniform-trousers": "They just pull on, which is why I picked them.",
      "nx-sn-uniform-undies-transport": "Pop a few in the spare clothes bag.",
      "nx-sn-uniform-tights": "Grey, to match the skirt.",
      "nx-sn-uniform-trainers": "One of my boys had black adidas ones.",
      "mf-sn-plush-lion-toy-gala": "Every circus needs one.",
      "mf-sn-wet-bag-blush-2-pack": "Two sizes. One for today's clothes, one for whatever happened to the socks.",
      "mf-sn-lunch-box-set-blossom-birds-3-pack": "Three pots, three sizes. For the snack on the way home.",
    },
    instagram: "Ad | contains affiliate links\n\nStarting nursery next week? I've packed the bag, three ways, and added each one up.\n\nThe Little Fox, £84.30\nThe Little Circus, £88.54\nThe Little Birds, £83.94\n\nIf yours has a uniform, there are two of those as well: trousers from £68, or a skirt and grey tights from £66. Those are the smallest sizes, and bigger ones cost a bit more.\n\nThe full tick list is on the last picture, with a few things to ask your nursery. There's a free printable of your own list on my site too, just pop your email in. Put a name on everything. Everything.\n\nCode THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items or furniture.\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#startingnursery #nurserybag #preschool #toddlermum #ukmum",
    tiktok: "Ad | contains affiliate links\nThe nursery bag, packed three ways and added up, from £83.94. Two uniforms as well, from £66. The full tick list is at the end. There's a free printable of your own list on my site too, just pop your email in.\nCode THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items or furniture.\n\nStyled by me in Cumbria\n\n#startingnursery #nurserybag #preschool #toddlermum #ukmum",
    tiktokHook: "Starting nursery: the bag, packed and added up",
    season: "Winter 2026",
    boardImage: "/edits/starting-nursery-card.png",
    cardImage: "/edits/starting-nursery-card.png",
    shareImage: "/edits/starting-nursery-share.png",
    moreBoards: ["/edits/starting-nursery-board-2.png", "/edits/starting-nursery-board-3.png", "/edits/starting-nursery-board-4.png", "/edits/starting-nursery-board-5.png", "/edits/starting-nursery-board-6.png", "/edits/starting-nursery-board-7.png"],
    palette: ["#B0582C", "#34608C", "#B05468", "#FBF6E9"],
    description:
      "What to pack for a child starting nursery: a tick list, and three packed bags and two plain uniforms, each with its total. Foxes, a circus or little birds.",
    looks: [
      { label: "The Little Fox", noun: "bag", productIds: ["mf-sn-backpack-forest-friends", "mf-sn-gym-bag-forest-friends", "mf-sn-bento-lunchbox-forest-friends", "mf-ne-fox-cuddle-cloth", "nx-sn-fox-hat-and-gloves", "nx-sn-fox-wellies"] },
      { label: "The Little Circus", noun: "bag", productIds: ["mf-sn-childrens-backpack-circus-show", "mf-sn-fabric-drawstring-backpack-circus-show", "mf-sn-bento-lunch-box-circus-show", "mf-sn-plastic-bottle-circus-show", "mf-sn-thermal-snack-bag-circus-show", "mf-sn-plush-lion-toy-gala"] },
      { label: "The Little Birds", noun: "bag", productIds: ["mf-sn-childrens-backpack-blossom-birds", "mf-sn-fabric-drawstring-backpack-blossom-birds", "mf-sn-bento-lunch-box-blossom-birds", "mf-sn-plastic-bottle-blossom-birds", "mf-sn-lunch-box-set-blossom-birds-3-pack", "mf-sn-wet-bag-blush-2-pack"] },
      { label: "The Trouser Uniform", noun: "uniform", productIds: ["nx-sn-uniform-polos", "nx-sn-uniform-trousers", "nx-sn-uniform-shoes", "nx-sn-uniform-trainers", "nx-sn-uniform-undies-transport"] },
      { label: "The Skirt Uniform", noun: "uniform", productIds: ["nx-sn-uniform-polos", "nx-sn-uniform-skirts", "nx-sn-uniform-tights", "nx-sn-uniform-mary-janes", "nx-sn-uniform-undies-fruit"] },
    ],
  },
  {
    slug: "newborn-essentials",
    title: "Newborn Essentials",
    searchTitle: "Newborn essentials checklist UK, with prices",
    intro: "This is the list I'd want handed to me: a shopping tick list for your little one's arrival, all added up. Pick the one you like of each, take off anything you've got or don't want, and send the rest to whoever keeps asking what to buy. On 29 December the 20 pieces came to £488.89 in blush pink, £511.86 in soft neutrals or £668.67 in sage green. Want to spend less? The list maker builds one to fit a budget of £200, £350 or £500.",
    note: "Prices checked on 29 December. Some are sale prices, so they may go back up.",
    offer: "5% off the full price Mabel & Fox pieces with code THEARCH. On orders over £30, one use per customer, not on sale items or furniture.",
    published: "2026-12-29",
    updated: "2026-12-29",
    ourList: true,
    wholeTotal: true,
    pieceNotes: {
      "mp-ne-bear-print-sleepsuit": "I like the ones with feet in at first.",
      "mp-ne-angelcare-bath-support-grey": "This is the one I used with my boys.",
      "mp-ne-aquascale-digital-baby-bath-white": "The thermometer and the scales are built in.",
    },
    printExtras: ["nappies", "cotton wool or wipes", "barrier cream", "car seat and pram", "nursing bras and breast pads"],
    choices: [
      { name: "The basket", ids: ["mp-ne-white-cable-knit-moses-basket", "mp-ne-sage-quilted-moses-basket", "mf-ne-seedling-print-moses-basket"], more: ["mf-ne-moses-basket-duckling"] },
      { name: "The stand", ids: ["mp-ne-rocking-moses-basket-stand-white", "mp-ne-rocking-moses-basket-stand-mocha", "mp-ne-rocking-moses-basket-stand-cashmere"] },
      { name: "The spare sheets", ids: ["mp-ne-moses-basket-fitted-sheets-cream", "mp-ne-moses-basket-sheets-leaf-print", "mp-ne-moses-basket-sheets-truffle"] },
      { name: "The sleepsuits", ids: ["mp-ne-bear-print-sleepsuit", "mp-ne-clover-print-all-in-one", "mp-ne-embroidered-flower-sleepsuit", "mp-ne-acorn-print-zip-sleepsuit", "mp-ne-elephant-print-sleepsuits", "mp-ne-watercolour-daisy-sleepsuit"], more: ["mp-ne-celebration-print-zip-sleepsuit", "mp-ne-hello-world-duck-sleepsuit", "mp-ne-rodeo-zip-sleepsuit"] },
      { name: "The vests", ids: ["mp-ne-white-long-sleeved-bodysuits", "mp-ne-white-sleeveless-bodysuits", "mp-ne-white-short-sleeved-bodysuits"] },
      { name: "The socks", ids: ["ff-ne-bear-roll-top-socks", "ff-ne-white-ribbed-roll-top-socks", "nx-ne-white-lace-baby-socks"] },
      { name: "The swaddle bag", ids: ["tt-ne-grobag-swaddle-bag-oatmeal-star", "tt-ne-grobag-swaddle-bag-woodland", "tt-ne-grobag-swaddle-bag-blush"] },
      { name: "The sound machine", ids: ["mp-ne-v-hush-lite-sound-machine", "mc-ne-smart-baby-sound-machine", "mp-ne-white-noise-machine-pink"] },
      { name: "The blanket", ids: ["mf-ne-knitted-blanket-rainbow-bobble", "mf-ne-knitted-blanket-sage-green", "mf-ne-knitted-blanket-dusty-lilac"], more: ["mf-ne-knitted-blanket-cloud-white", "mp-ne-knitted-blanket-safari-sage", "mp-ne-knitted-blanket-berry-frill", "mp-ne-knitted-blanket-neutral-stripe", "mf-ne-knitted-blanket-sky-blue", "mp-ne-knitted-blanket-pink-wave"] },
      { name: "The dummies", ids: ["mf-ne-dummies-moonlight-cream", "mf-ne-dummies-moonlight-sage", "mf-ne-dummies-floral-heart-blush"] },
      { name: "The changing mat", ids: ["mf-ne-baby-changing-mat-mr-goose", "mf-ne-baby-changing-mat-sage-gingham", "mf-ne-cushion-changing-mat-sweet-pea"], more: ["mp-ne-changing-mattress-bunny", "mf-ne-cushion-changing-mat-willow", "mf-ne-baby-changing-mat-blue-gingham"] },
      { name: "The nappy caddy", ids: ["mf-ne-gingham-nappy-caddy-beige", "sb-ne-nappy-caddy-little-farm", "tb-ne-nappy-caddy-little-flowers"] },
      { name: "The muslins", ids: ["mp-ne-large-muslin-squares-duckling", "sb-ne-muslin-squares-forest-treasures-and-sage", "sb-ne-muslin-squares-pure-blossom"], more: ["mp-ne-large-muslin-squares-brown-bear", "mp-ne-muslin-squares-sage-green", "mp-ne-large-muslin-squares-wildflower"] },
      { name: "The baby bath or support", ids: ["mp-ne-angelcare-bath-support-grey", "mp-ne-aquascale-digital-baby-bath-white", "mp-ne-shnuggle-newborn-baby-bath-taupe", "tb-ne-nati-baby-bath-sage", "tb-ne-nati-baby-bath-shell-pink", "mp-ne-shnuggle-baby-bath-cookies-and-cream"] },
      { name: "The hooded towel", ids: ["mp-ne-hooded-towel-bear", "mp-ne-hooded-towel-dinosaur", "mp-ne-hooded-towel-seedling", "mp-ne-hooded-towel-duck", "mp-ne-hooded-towel-pink-bunny"] },
      { name: "The washing bits", ids: ["mf-ne-washcloths-almond", "mf-ne-bath-mitt-riverbank", "tb-ne-mouse-wash-mitt"] },
      { name: "The changing bag", ids: ["mp-ne-luxe-minimalist-backpack-russett", "mp-ne-changing-backpack-forest-green", "mf-ne-changing-bag-cherry-flowers"], more: ["mf-ne-changing-bag-gingham-moka", "mf-ne-changing-rucksack-mimosa-green", "mf-ne-changing-bag-mimosa-pink"] },
      { name: "The travel mat", ids: ["mf-ne-travel-changing-mat-goose", "mf-ne-travel-changing-mat-sage-gingham", "mf-ne-changing-mat-mimosa-pink"] },
      { name: "The first cuddly", ids: ["mf-ne-goose-cuddle-cloth", "mf-ne-fox-cuddle-cloth", "sb-ne-deer-cuddle-cloth-fairy-garden"], more: ["mp-ne-bear-comforter", "mp-ne-duckling-comforter", "mp-ne-pink-bunny-comforter"] },
      { name: "The bottles", ids: ["mp-ne-natural-start-bottles-150ml", "mp-ne-glass-bottle-newborn-starter-set", "mp-ne-natural-start-feeding-journey-bottle-set"] },
      { name: "The breast pump", ids: ["mp-ne-manual-breast-pump", "mp-ne-momcozy-m5-wearable-breast-pump", "mp-ne-double-wearable-breast-pump"] },
      { name: "The steriliser", ids: ["mp-ne-2-in-1-microwave-steriliser", "mp-ne-baby-brezza-steriliser-and-dryer", "mp-ne-uv-steriliser-and-dryer"] },
      { name: "The healthcare kit", ids: ["tt-ne-baby-healthcare-kit", "mp-ne-littlelife-first-aid-kit", "mp-ne-momcozy-core-baby-kit"] },
      { name: "For taking a temperature", ids: ["tt-ne-flexipen-digital-thermometer", "tt-ne-in-ear-thermometer-from-3-months", "tt-ne-no-touch-forehead-thermometer"] },
      { name: "Bath and room thermometers", ids: ["mp-ne-turtle-bath-thermometer", "mp-ne-star-bath-and-room-thermometer", "mp-ne-gro-egg-2-room-thermometer"] },
      { name: "A bouncer", ids: ["mp-ne-apollo-bouncer-duckling", "mp-ne-tempo-rocker-and-bouncer-blush", "mp-ne-babybjorn-bouncer-bliss-light-beige"] },
      { name: "Or a swing", ids: ["mp-ne-joie-serina-swing-dune", "mp-ne-maxi-cosi-cassia-swing-beige", "mp-ne-alto-smart-swing-thyme"] },
      { name: "The next to me", ids: ["mp-ne-lua-2-bedside-crib-sand", "tb-ne-cozee-air-2-bedside-crib-eucalyptus", "mp-ne-snuzpod-studio-bedside-crib-natural"] },
      { name: "The sheets for it", ids: ["mp-ne-lua-crib-sheets-cosmic-sky", "tb-ne-cozee-crib-sheets-our-planet", "mp-ne-snuzpod-crib-sheets-sand-cloud"] },
    ],
    section: "nursery",
    season: "Winter 2026",
    boardImage: "/edits/newborn-essentials-card.png",
    shareImage: "/edits/newborn-essentials-share.png",
    moreBoards: ["/edits/newborn-essentials-board-2.png", "/edits/newborn-essentials-board-3.png", "/edits/newborn-essentials-board-4.png", "/edits/newborn-essentials-board-5.png", "/edits/newborn-essentials-board-6.png", "/edits/newborn-essentials-board-7.png", "/edits/newborn-essentials-board-8.png", "/edits/newborn-essentials-board-9.png", "/edits/newborn-essentials-board-10.png", "/edits/newborn-essentials-board-11.png", "/edits/newborn-essentials-board-1.png"],
    palette: ["#546A68", "#E2E8E5", "#DE8468", "#F7F1E3"],
    description:
      "A shopping tick list of everything you need for your little one's arrival, with every price: sleep, first clothes, changing, bath, going out and feeding. Pick your own and the total follows.",
    cardImage: "/edits/newborn-essentials-card.png",
    instagram: "Ad | contains affiliate links\n\nA shopping tick list of everything you need for your little one's arrival. It's in the order I'd panic about it, and it's all added up.\n\nThe 20 pieces, all in:\n\nSoft neutrals, £511.86\nSage green, £668.67\nBlush pink, £488.89\n\nPick the ones you like, take off what you've already got, and send the rest to whoever keeps asking what to buy.\n\nFeeding, the handy bits, a baby chair and the next to me are on there too, if you want them.\n\nCode THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items or furniture.\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#newbornessentials #newbornchecklist #mumtobe #babyshower #ukmum",
    tiktok: "Ad | contains affiliate links\nA shopping tick list for your little one's arrival, all added up. 20 pieces from £488.89. Pick the ones you like, then get your own list as a free printable when you join my email list.\nCode THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items or furniture.\n\nStyled by me in Cumbria\n\n#newbornessentials #newbornchecklist #mumtobe #babyshower #ukmum",
    tiktokHook: "Newborn essentials: everything, added up",
    pins: [
      { label: "The tick list", title: "Newborn essentials checklist UK: 20 pieces, £511.86", description: "Ad: The newborn tick list, room by room: clothes, sleep, changing, bath, feeding and going out. The 20 pieces I picked come to £511.86 in soft neutrals, £668.67 in sage green or £488.89 in blush pink. Choose your own and the total follows. Code THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items or furniture.", tags: "newborn essentials, newborn checklist, mum to be, baby list, baby shower" },
      { label: "Moses baskets", title: "Moses basket, stand and sheets: £164.20 all in", description: "Ad: Moses baskets with a stand, mattress and spare sheets. White cable knit £164.20, sage quilted £188.00, white with little flowers £177.99. Every piece priced and linked. Code THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items or furniture.", tags: "newborn essentials, newborn checklist, moses basket, neutral nursery, sage nursery" },
      { label: "Bedside cribs", title: "Bedside crib and sheets, added up: from £171", description: "Ad: Next to me cribs with a pack of sheets: sand £245.00, eucalyptus £201.40 and natural wood £171.00. Every piece priced and linked.", tags: "newborn essentials, newborn checklist, next to me crib, bedside crib, nursery ideas" },
      { label: "First clothes", title: "First newborn clothes: sleepsuit, vests and socks, £33.10", description: "Ad: Sleepsuits with feet, white vests in packs of 5 and pale socks. Little bears £33.10, clover £34.50, embroidered flowers £31.00. Pack sizes differ, so the totals do too. Every piece priced and linked.", tags: "newborn essentials, newborn checklist, newborn clothes, baby sleepsuits, neutral baby clothes" },
      { label: "Cosy bits", title: "Newborn blanket, swaddle bag and more: £101.56 all in", description: "Ad: A swaddle bag, a sound machine, a knitted blanket and dummies if you want them. Soft neutrals £101.56, sage green £104.56, blush pink £86.57. Every piece priced and linked. Code THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items or furniture.", tags: "newborn essentials, newborn checklist, knitted baby blanket, swaddle bag, baby shower gifts" },
      { label: "Changing bits", title: "Changing mat, nappy caddy and muslins: £60.78 all in", description: "Ad: The nappy changing bits: goose and beige gingham £60.78, sage gingham and little farm £72.14, bows and little flowers £55.95. Every piece priced and linked. Code THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items or furniture.", tags: "newborn essentials, newborn checklist, nappy caddy, changing mat, changing station" },
      { label: "Bath bits", title: "Newborn bath time list: £55.98 for the set", description: "Ad: A bath support or a baby bath, a hooded towel and something for washing. The bear towel set £55.98, the dinosaur set £92.58, the bunny ears set £49.09. The bath support is the one I used. Code THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items or furniture.", tags: "newborn essentials, newborn checklist, baby bath, hooded towel, baby bath time" },
      { label: "Feeding bits", title: "Bottles, breast pump and steriliser: from £62.98", description: "Ad: The feeding bits, by budget: keep it small £62.98, in the middle £216.47, the full works £300.00. You won't need all of it, just your bits. Every piece priced and linked.", tags: "newborn essentials, newborn checklist, baby bottles, breast pump, steriliser" },
      { label: "Handy bits", title: "The newborn bits you forget: from £50.98", description: "Ad: A healthcare kit, a thermometer, and one for the bath or the room. Keep it small £50.98, in the middle £90.97, the full works £133.97. Every piece priced and linked.", tags: "newborn essentials, newborn checklist, baby healthcare kit, baby thermometer, mum to be" },
      { label: "Baby chairs", title: "Baby bouncer or swing? From £71.20", description: "Ad: Bouncers from £71.20 and swings from £100.00. You only need the one, not both. Every one priced and linked.", tags: "newborn essentials, newborn checklist, baby bouncer, baby swing, baby chair" },
      { label: "Going out bits", title: "Changing bag, travel mat and a cuddly: £96.24 all in", description: "Ad: For when you finally leave the house. Brown backpack and goose mat £96.24, forest green backpack and sage gingham £176.89, cherry flowers and mimosa £88.29. Every piece priced and linked. Code THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items or furniture.", tags: "newborn essentials, newborn checklist, changing bag, changing backpack, travel changing mat" },
    ],
    looks: [
      { label: "Sleep", noun: "set", productIds: ["mp-ne-white-cable-knit-moses-basket", "mp-ne-rocking-moses-basket-stand-white", "mp-ne-moses-basket-mattress", "mp-ne-moses-basket-fitted-sheets-cream"] },
      { label: "First clothes", noun: "set", productIds: ["mp-ne-bear-print-sleepsuit", "mp-ne-white-long-sleeved-bodysuits", "ff-ne-bear-roll-top-socks"] },
      { label: "Cosy bits", noun: "set", productIds: ["tt-ne-grobag-swaddle-bag-oatmeal-star", "mp-ne-v-hush-lite-sound-machine", "mf-ne-knitted-blanket-rainbow-bobble", "mf-ne-dummies-moonlight-cream"] },
      { label: "Changing", noun: "set", productIds: ["mf-ne-baby-changing-mat-mr-goose", "mf-ne-gingham-nappy-caddy-beige", "mp-ne-large-muslin-squares-duckling"] },
      { label: "Bath", noun: "set", productIds: ["mp-ne-angelcare-bath-support-grey", "mp-ne-hooded-towel-bear", "mf-ne-washcloths-almond"] },
      { label: "Going out", noun: "set", productIds: ["mp-ne-luxe-minimalist-backpack-russett", "mf-ne-travel-changing-mat-goose", "mf-ne-goose-cuddle-cloth"] },
      { label: "Feeding", noun: "set", optional: true, productIds: ["mp-ne-natural-start-bottles-150ml", "mp-ne-manual-breast-pump", "mp-ne-2-in-1-microwave-steriliser"] },
      { label: "Handy bits", noun: "set", optional: true, productIds: ["tt-ne-baby-healthcare-kit", "tt-ne-flexipen-digital-thermometer", "mp-ne-turtle-bath-thermometer"] },
      { label: "Baby chair", kind: "shortlist", optional: true, productIds: ["mp-ne-apollo-bouncer-duckling", "mp-ne-joie-serina-swing-dune"] },
      { label: "Next to me", noun: "set", optional: true, productIds: ["mp-ne-lua-2-bedside-crib-sand", "mp-ne-lua-crib-sheets-cosmic-sky"] },
    ],
  },
  {
    slug: "big-toy-storage",
    title: "The Big Toy Clean Up",
    searchTitle: "Big toy storage: toy boxes and giant baskets",
    published: "2026-12-28",
    // Prices read on 28 Dec 2026. Four of the twelve are sale prices.
    instagram: "Ad | contains affiliate links\n\nCute little baskets were never going to cover it. We need big storage.\n\nSo this time I only looked at the big stuff, wrote down the sizes and added it all up:\n\nThe TOYS box corner, four finds, £200.89\nThe wicker house corner, four finds, £227.49\nThe little house corner, four finds, £271.19\n\nThe white toy box says TOYS on the front, in case anyone was in doubt. If the lid shuts, it counts as tidy.\n\nMy code THEARCH takes 5% off the circus bag at Mabel & Fox (orders over £30, one use per customer, not on sale items).\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#toystorage #toybox #playroomideas #ukmum #thearchedits",
    tiktok: "Ad | contains affiliate links\nCute little baskets were never going to cover it. Three corners of big toy storage, all added up: £200.89, £227.49 and £271.19. Every piece and its size is on my site, link in my Instagram bio.\n\nStyled by me in Cumbria\n\n#toystorage #toybox #playroomideas #ukmum",
    tiktokHook: "If the lid shuts, it counts as tidy",
    pins: [
      { label: "The TOYS box corner", title: "Big toy storage: toy box and baskets, £200.89", description: "Ad: A white TOYS toy box, a big quilted basket, a circus toy bag that opens to 140cm and an extra large crab basket. Four big finds, £200.89 for the lot, with the sizes. Every piece priced and linked. Code THEARCH: 5% off the circus bag at Mabel & Fox, orders over £30, one use, not sale items.", tags: "toy box, big toy storage, playroom storage, toy storage ideas, kids room" },
      { label: "The wicker house corner", title: "Wicker house baskets for toys: £227.49 all in", description: "Ad: Three wicker house baskets, an extra large lion basket, a rabbit basket and a big cream basket. Four big finds, £227.49 for the lot, with the sizes. Every piece priced and linked.", tags: "wicker toy basket, house basket, lion basket, neutral playroom, large toy basket, toy storage" },
      { label: "The little house corner", title: "House shaped toy storage: four finds, £271.19", description: "Ad: A house bookcase 83cm high with two cupboards, an extra large giraffe basket, a big quilted basket and a set of three stripy baskets. Four big finds, £271.19 for the lot, with the sizes. Every piece priced and linked.", tags: "house bookcase, large toy basket, playroom storage, kids room, toy storage" },
    ],
    intro: "The little baskets are cute, but I think we need big storage. So this time I only looked at the big stuff: a proper toy box, giant baskets and a bookcase shaped like a little house. It's three corners, four finds in each, with the size of every piece and each corner added up.",
    note: "Prices checked on 28 December. Four of the twelve are sale prices, so they may go back up. The two Little Dutch baskets are priced for the large size, so pick Large on Scandiborn's page.",
    pieceNotes: {
      "sb-storage-ltv-toy-box": "67.5cm wide, 42.5cm deep, 53cm high. If the lid shuts, it counts as tidy.",
      "sb-ld-basket-sage-large": "The large one, 35 x 40cm. I'd put the teddies in it.",
      "mf-pg-circus-storage-bag": "Opens flat to 140cm across. I picked it for the building bricks.",
      "sb-bb-crab-basket-xl": "45cm high, 36cm wide. I picked it for his face.",
      "sb-storage-cc-dutch-house": "Three baskets, and the price is for all three. The biggest is 60cm high, then 50cm and 40cm. Three more houses for me to tidy.",
      "sb-bb-lion-basket-xl": "45cm wide, 36cm high. I picked it for the mane.",
      "mf-lw-rabbit-basket-mist": "32cm wide, 38cm high.",
      "sb-ld-basket-beige-stripe-large": "The large one, 35 x 40cm.",
      "sb-cc-playhouse-bookcase": "83cm high, 67cm wide, 30cm deep, with two cupboards at the bottom. A house for the toys. They'd taken over mine.",
      "sb-bb-giraffe-basket-xl": "45cm wide, 36cm high. I picked it for the eyelashes.",
      "sb-ar-quilted-basket-coastline": "42 x 35cm. The blue check is on one side and the little print is on the other.",
      "sb-storage-avery-maize-set": "Three baskets, and the price is for all three. They're 34 x 33cm, 27 x 28cm and 22 x 23cm.",
    },
    offer: "5% off the circus storage bag at Mabel & Fox with code THEARCH. On orders over £30, one use per customer, not on sale items.",
    section: "nursery",
    season: "Winter 2026",
    boardImage: "/edits/big-toy-storage-board-1c.png",
    moreBoards: ["/edits/big-toy-storage-board-2c.png", "/edits/big-toy-storage-board-3c.png"],
    cardImage: "/edits/big-toy-storage-cardb.png",
    shareImage: "/edits/big-toy-storage-shareb.png",
    palette: ["#A8536A", "#A9604A", "#4F7390", "#FBF6E9"],
    description:
      "Big toy storage in three corners, four finds in each: the TOYS box corner £200.89, the wicker house corner £227.49 and the little house corner £271.19. Every piece linked, with its size.",
    looks: [
      { label: "The TOYS box corner", noun: "corner", productIds: ["sb-storage-ltv-toy-box", "sb-ld-basket-sage-large", "mf-pg-circus-storage-bag", "sb-bb-crab-basket-xl"] },
      { label: "The wicker house corner", noun: "corner", productIds: ["sb-storage-cc-dutch-house", "sb-bb-lion-basket-xl", "mf-lw-rabbit-basket-mist", "sb-ld-basket-beige-stripe-large"] },
      { label: "The little house corner", noun: "corner", productIds: ["sb-cc-playhouse-bookcase", "sb-bb-giraffe-basket-xl", "sb-ar-quilted-basket-coastline", "sb-storage-avery-maize-set"] },
    ],
  },
  {
    slug: "toy-storage",
    title: "The Big After-Christmas Clean Up",
    searchTitle: "Toy storage ideas for after Christmas",
    published: "2026-12-26",
    // Prices read on 26 Dec 2026. Eight of the fifteen are sale prices: recheck on launch day.
    instagram: "Ad | contains affiliate links\n\nI'm sat looking at all the new toys thinking, where on earth are these going?\n\nSo I went looking for storage I'd be happy to leave out, and added it all up:\n\nThe house box corner, five finds, £81.88\nUp off the floor, five finds, £106.77\nThe blue corner, five finds, £87.80\n\nThe rope house box is £15, was £30. It got me first.\n\nMy code THEARCH takes 5% off at Mabel & Fox on orders over £30 (one use per customer, not on sale items).\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#toystorage #playroomideas #kidsroomdecor #ukmum #thearchedits",
    tiktok: "Ad | contains affiliate links\nWhere on earth are all these toys going? Three corners of storage, all added up: £81.88, £106.77 and £87.80. Every piece is on my site, link in my Instagram bio.\n\nStyled by me in Cumbria\n\n#toystorage #playroomideas #ukmum #kidsroom",
    tiktokHook: "Where on earth are all these toys going?",
    pins: [
      { label: "The house box corner", title: "Toy storage ideas: five finds, £81.88 all in", description: "Ad: A rope house storage box, gingham and teddy baskets, lemon print boxes and little suitcases for the toys. Five finds, £81.88 for the lot. Every piece priced and linked. Code THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items.", tags: "toy storage, toy storage ideas, playroom storage, kids room, storage baskets" },
      { label: "Up off the floor", title: "Wall storage for a kids' room: £106.77 all in", description: "Ad: A rattan wall shelf, dino wall storage, hanging pockets, a woven caddy and green crates to get the toys off the floor. Five finds, £106.77 for the lot. Every piece priced and linked.", tags: "kids wall storage, rattan shelf, playroom ideas, kids room, toy storage" },
      { label: "The blue corner", title: "Blue gingham toy storage: five finds, £87.80", description: "Ad: A personalised gingham toy basket, gingham caddy, quilted basket, fox suitcases and yellow crates. Five finds, £87.80 for the lot. Every piece priced and linked. Code THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items.", tags: "blue kids room, gingham storage, toy basket, playroom storage, toy storage" },
    ],
    intro: "Christmas night, I was sat looking at all the new toys thinking, where on earth are these going? So I went looking for storage I'd be happy to leave out in the room. It's three little corners, five finds in each, and every corner is added up.",
    note: "Prices checked on 26 December. Eight of the fifteen are sale prices, so they may go back up. I started with the rope house box, then found everything else to go with it.",
    pieceNotes: {
      "dunelm-rope-house-box": "The one that started all this. I'd put the teddies in it.",
      "sb-ld-suitcases-safari": "I'd use these for all the tiny bits.",
      "mf-rattan-wall-shelf": "I picked this for the books.",
      "sb-ld-basket-denim-small": "This is the price for the small one.",
      "mf-personalised-ruffle-basket-blue": "I'd have Toys on it, like the picture. We live in hope.",
    },
    offer: "5% off the full price Mabel & Fox pieces (the gingham baskets, lemon boxes and blue caddy) with code THEARCH. On orders over £30, one use per customer, not on sale items.",
    section: "nursery",
    season: "Winter 2026",
    boardImage: "/edits/toy-storage-board-1.png",
    moreBoards: ["/edits/toy-storage-board-2.png", "/edits/toy-storage-board-3.png"],
    cardImage: "/edits/toy-storage-card.png",
    shareImage: "/edits/toy-storage-share.png",
    palette: ["#6F8A62", "#A9604A", "#4F7390", "#FBF6E9"],
    description:
      "Toy storage in three corners, five finds in each: the house box corner £81.88, up off the floor £106.77 and the blue corner £87.80. Every piece linked and added up.",
    looks: [
      { label: "The house box corner", noun: "corner", productIds: ["dunelm-rope-house-box", "mf-ruffle-basket-olive", "mf-teddy-storage-basket-milk", "mf-ks-storage-boxes-lemon", "sb-ld-suitcases-safari"] },
      { label: "Up off the floor", noun: "set", productIds: ["mf-rattan-wall-shelf", "mf-pg-wall-storage-dino", "sb-ld-organiser-soft-beige", "mf-woven-caddy", "sb-lw-small-crates-ivy"] },
      { label: "The blue corner", noun: "corner", productIds: ["mf-personalised-ruffle-basket-blue", "sb-ld-basket-denim-small", "sb-ld-suitcases-forest", "sb-lw-small-crates-lemon", "mf-nappy-caddy-blue-gingham"] },
    ],
  },
  {
    slug: "grow-into-it",
    title: "Grow Into It",
    searchTitle: "Next sale kids' clothes to buy a size up",
    published: "2026-12-24",
    updated: "2026-12-24",
    instagram: "Ad | contains affiliate links\n\nThe Next sale is open, and this is what I do every year: buy ahead, a size up, so next winter and next Christmas are sorted before they come round.\n\nTwo boards, every piece priced:\nBoys and baby: 12 pieces from £101 (was £215)\nGirls: 13 pieces from £143 (was £306)\n\nPrices are for the smallest size, so bigger sizes cost a little more, and some are multipacks. Sale stock goes fast.\n\nSend this to a mum who's shopping the sale.\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#nextsale #sizeup #kidsfashionuk #babyclothesuk #ukmum",
    tiktok: "Ad | contains affiliate links\nMy Next sale picks, bought a size up. Boys and baby, 12 pieces from £101. Girls, 13 pieces from £143. Every piece priced on my site, link in my Instagram bio.\n\nStyled by me in Cumbria\n\n#nextsale #sizeup #kidsfashionuk #ukmum",
    tiktokHook: "My Next sale picks, bought a size up",
    pins: [
      { label: "Boys and baby", title: "Next sale picks, a size up: 12 pieces from £101", description: "Ad: My Next sale picks for boys and baby, bought a size up for next winter and next Christmas. 12 pieces from £101 (was £215) in the smallest sizes. Every piece priced and linked.", tags: "next sale, baby clothes, boys clothes, size up, kids sale" },
      { label: "Girls", title: "Next sale picks for girls, a size up: 13 pieces from £143", description: "Ad: My Next sale picks for girls, bought a size up for next winter and next Christmas. 13 pieces from £143 (was £306) in the smallest sizes. Every piece priced and linked.", tags: "next sale, girls clothes, baby girl clothes, size up, kids sale" },
    ],
    intro: "Every year in the Next sale I buy ahead: coats, knits, shoes and next Christmas, all a size up so they fit when the time comes. Two boards, one for boys and baby and one for girls, each with a Top Pick.",
    note: "Prices checked in the Next app on Christmas Eve, for the smallest size. Most Next pieces cost a little more in bigger sizes, several are multipacks, and sale stock sells out fast. Shopping the sales for the nursery too? My Dream Nursery and the Silver Cross sale picks are on the sale page.",
    pieceNotes: {
      "next-k82052": "My Top Pick for boys and baby.",
      "next-w60662": "My Top Pick for the girls.",
    },
        section: "outfits",
    season: "Winter 2026",
    boardImage: "/edits/grow-into-it-board-1.png",
    moreBoards: ["/edits/grow-into-it-board-2.png"],
    palette: ["#284A80", "#B03C64", "#C8785C", "#F7F1E5"],
    description:
      "My Next sale picks, bought a size up: boys and baby, 12 pieces from £101 (was £215), and girls, 13 pieces from £143 (was £306), at smallest-size sale prices.",
    looks: [
      { label: "Boys and baby", noun: "board", productIds: ["next-k82052", "next-y98859", "next-w15720", "next-h59391", "next-g20618", "next-w17297", "next-y39633", "next-h60293", "next-v83801", "next-v83805", "next-g37297", "next-g34062"] },
      { label: "Girls", noun: "board", productIds: ["next-w60662", "next-v45106", "next-w76291", "next-g74139", "next-w11245", "next-d36253", "next-b73561", "next-v42986", "next-v72367", "next-y54318", "next-g25750", "next-h98761", "next-w12761"] },
    ],
  },
  {
    slug: "dream-nursery",
    title: "The Dream Nursery",
    searchTitle: "Whole nursery room ideas in the sale",
    published: "2026-12-21",
    updated: "2026-12-21",
    instagram: "Ad | contains affiliate links\n\nWhen I was getting our nursery ready, I could find cots everywhere but never the whole room. So I've put three together, each in one theme, and added them up at today's sale prices.\n\nThe Little Forest: sage, green gingham and oak, £530.88 for the whole room.\nStrawberry Milk: blush gingham and white, £462.41.\nHoney Cottage: oatmeal gingham and honey wood, £542.62.\n\nAlready got the cot? Each room has a second total for just the pretty bits, from £83.41.\n\nMy code THEARCH takes 5% off at Mabel & Fox on orders over £30 (one use per customer, not on sale items or furniture). It works on the baskets, cushions, blanket, bow and beige caddy.\n\nStyled by me in Cumbria\nLink in bio to shop\n\n#nurseryinspo #nurseryideas #babynursery #ukmum #thearchedits",
    tiktok: "Ad | contains affiliate links\nThree dream nurseries, every piece added up. Sage £530.88, blush £462.41, oatmeal £542.62, all at sale prices. Code THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items or furniture.\n\nStyled by me in Cumbria\n\n#nurseryinspo #nurseryideas #babynursery #ukmum",
    tiktokHook: "The whole nursery, added up: from £462.41 in the sale",
    pins: [
      { label: "The Little Forest", title: "Sage gingham nursery: the whole room for £530.88", description: "Ad: A whole nursery in one theme, sage, green gingham and oak, added up at today's sale prices. Cot bed and changer, changing mat and caddy, blanket, basket and garland. Already got the cot? The rest is £101.88. Code THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items.", tags: "nursery ideas, sage nursery, gingham nursery, baby room, nursery inspiration" },
      { label: "Strawberry Milk", title: "Pink gingham nursery: the whole room for £462.41", description: "Ad: A blush gingham and white nursery, styled together and added up at today's sale prices. Cot bed, changers, changing mat and caddy, basket and cushion. Already got the cot? The rest is £83.41. Code THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items.", tags: "pink nursery, gingham nursery, baby girl nursery, nursery ideas, nursery inspiration" },
      { label: "Honey Cottage", title: "Neutral gingham nursery: the whole room for £542.62", description: "Ad: An oatmeal gingham and honey wood nursery for any baby, added up at today's sale prices. Cot bed and changer, changing mat, nappy caddy, basket, cushion, bow and garland. Already got the cot? The rest is £113.62. Code THEARCH: 5% off Mabel & Fox, orders over £30, one use, not sale items.", tags: "neutral nursery, gender neutral nursery, gingham nursery, nursery ideas, nursery inspiration" },
    ],
    intro: "When I was getting our nursery ready, I could find cots everywhere, but never the whole room. I wanted to see the cot, the changing mat, the blanket and the little bits on the shelf all together, so I could picture it. So that's what this is: three whole rooms, each styled in one theme and added up at sale prices. If you've already got the cot, the second total under each room is just the pretty bits.",
    note: "Prices checked on 21 December. Most of these are sale prices, so they may go back up when the sales end.",
    pieceNotes: {
      "sb-garland-pure-sage": "I'd hang this above the cot.",
      "mf-ruffle-cushion-pink": "I'd put this on the feeding chair.",
      "mf-gingham-bow-beige": "I'd hang this over the cot or on the door.",
    },
    offer: "5% off the Mabel & Fox pieces that are full price (baskets, cushions, blanket, bow and beige nappy caddy) with code THEARCH. On orders over £30, one use per customer, not on sale items or furniture.",
    plannedFor: "Now: January sales, then refresh for 2 January nursery week",
    section: "nursery",
    season: "Winter 2026",
    boardImage: "/edits/dream-nursery-board-1.png",
    moreBoards: ["/edits/dream-nursery-board-2.png", "/edits/dream-nursery-board-3.png"],
    cardImage: "/edits/dream-nursery-card.png",
    shareImage: "/edits/dream-nursery-share.png",
    palette: ["#566E4A", "#B05C64", "#8A6842", "#F7F1E3"],
    description:
      "Three whole nurseries, each in one theme: sage gingham, blush gingham and oatmeal gingham. Cot, changer and every finishing touch, added up at today's sale prices, with a second total if you already have the cot.",
    looks: [
      { label: "The Little Forest", noun: "room", alsoTotal: { label: "The room dressed, without the furniture", leaveOut: ["tb-misha-hallee-set-sage"] }, productIds: ["tb-misha-hallee-set-sage", "mf-nappy-caddy-wedge-sage-gingham", "mf-knitted-baby-blanket-sage", "mf-ruffle-basket-olive", "sb-garland-pure-sage"] },
      { label: "Strawberry Milk", noun: "room", alsoTotal: { label: "The room dressed, without the furniture", leaveOut: ["tb-rio-2pc-room-set-white"] }, productIds: ["tb-rio-2pc-room-set-white", "mf-nappy-caddy-wedge-blush-gingham", "mf-ruffle-basket-pink", "mf-ruffle-cushion-pink"] },
      { label: "Honey Cottage", noun: "room", alsoTotal: { label: "The room dressed, without the furniture", leaveOut: ["tb-misha-hallee-set-mushroom"] }, productIds: ["tb-misha-hallee-set-mushroom", "mf-changing-mat-beige-gingham", "mf-nappy-caddy-beige-gingham", "mf-ruffle-basket-beige", "mf-ruffle-cushion-beige", "mf-gingham-bow-beige", "sb-garland-pure-soft-beige"] },
    ],
  },
  {
    slug: "top-pick-blue-stripe-pramsuit",
    title: "Top Pick: The Blue Stripe Pramsuit",
    searchTitle: "Blue stripe borg pramsuit for babies",
    instagram: "Ad | contains affiliate links\n\nMy top pick this week 💙\n\nThis blue stripe borg pramsuit from Next is the one I'd pick for my boys. I've styled it for the pram with a sage knitted blanket, a little teddy rattle and borg moccasin booties.\n\nAll four pieces come to £66.39 in the smallest size, and the rattle and booties are both on sale at the moment 🏷️ Every piece is linked on the site.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop 🛍️\n\n#pramsuit #babyoutfit #winterbaby #babystyle #ukmum",
    tiktok: "Ad | contains affiliate links\nThe one I'd pick for my boys 💙 Blue stripe borg pramsuit, styled for the pram. All four pieces £66.39, two on sale.\n\nStyled by me in Cumbria\n\n#pramsuit #babyoutfit #winterbaby #ukmum",
    tiktokHook: "My top pick this week: four pieces, £66.39",
    intro: "My top pick this week, and the one I'd choose for my boys. I've styled this blue stripe borg pramsuit from Next: a sage knitted blanket over the top, a little teddy rattle and borg moccasin booties.",
    note: "Prices checked on 21 December. The teddy rattle and the booties are sale prices, so they may go back up.",
    pieceNotes: {
      "next-blue-stripe-pramsuit": "The one I'd pick for my boys.",
      "mf-knitted-baby-blanket-sage": "I tucked this over the top for the pram.",
      "mf-jollein-rattle-teddy-natural": "I added this for little hands, and it is on sale.",
      "mp-borg-moccasin-booties": "I matched these to the borg on the suit.",
    },
    published: "2026-12-21",
    plannedFor: "Now: winter pram walks",
    section: "outfits",
    season: "Winter 2026",
    boardImage: "/edits/top-pick-blue-stripe-pramsuit-board.png",
    palette: ["#7E93A3", "#8FA383", "#F7F1E3", "#4A372A"],
    description:
      "My top pick this week: a blue stripe borg pramsuit from Next, styled for the pram with a sage knitted blanket, a teddy rattle and borg booties. Four pieces from £66.39 (the pramsuit is £22 to £24 by size), every one linked.",
    looks: [
      { label: "Baby", noun: "set", productIds: ["next-blue-stripe-pramsuit", "mf-knitted-baby-blanket-sage", "mf-jollein-rattle-teddy-natural", "mp-borg-moccasin-booties"] },
    ],
  },
  {
    slug: "storage-edit",
    title: "The Storage Edit",
    searchTitle: "Kids' room storage: baskets and toy boxes",
    instagram: "The Storage Edit 🧺\n\n29 storage ideas for a little one's room, from £14.95 to £749: statement baskets, soft and woven baskets, shelves and bookcases, and toy boxes and crates. Think stripes, rattan, soft pebbles and plenty of room for the toys.\n\nA few are reduced at the moment, so I've shown the sale price next to the original. Prices and stock can change quickly, so check the site before you buy.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop 🛍️\n\n#kidsroom #nurseryideas #toystorage #kidsroomdecor #ukmum",
    // Prices as Gemma sent them on 9 Dec 2026. Five CuddleCo pieces are reduced (was prices on the
    // pieces); recheck them. The Zuri House crochet bag and the Little Dutch quilted basket say "from"
    // on the board but show one price here, which Gemma accepted.
    // 26 Dec 2026: all 29 rechecked on Scandiborn. Five more reduced; pink curry basket sold out, so it is off board 1.
    published: "2026-12-09",
    updated: "2026-12-26",
    note: "Prices checked on 26 December. Some pieces are in Scandiborn's sale, which could end without notice, so check the price on their page. The Nobodinoz pink curry stripes basket was sold out when I checked.",
    section: "nursery",
    season: "Winter 2026",
    boardImage: "/edits/storage-edit-26-board-1.png",
    moreBoards: ["/edits/storage-edit-26-board-2.png", "/edits/storage-edit-26-board-3.png", "/edits/storage-edit-26-board-4.png"],
    cardImage: "/edits/storage-edit-26-card.png",
    shareImage: "/edits/storage-edit-26-share.png",
    palette: ["#1F294D", "#E3A83B", "#E8D9BF", "#B7664A"],
    description:
      "29 storage ideas for a baby's or child's room from Scandiborn: statement baskets, soft and woven baskets, shelves and bookcases, and toy boxes and crates. Every piece linked, with what each costs.",
    looks: [
      { label: "Statement baskets", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["sb-storage-nobodinoz-green-blue", "sb-storage-nobodinoz-pink-curry", "sb-storage-nobodinoz-maroon", "sb-storage-nobodinoz-mustard", "sb-storage-bb-lion", "sb-storage-bb-starfish", "sb-storage-bb-toadstool"] },
      { label: "Soft & woven baskets", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["sb-storage-ld-goose", "sb-storage-ld-quilted-fairy", "sb-storage-avery-quilted", "sb-storage-avery-maize-set", "sb-storage-zuri-crochet-bag", "sb-storage-cc-country-cottage", "sb-storage-cc-dutch-house"] },
      { label: "Shelves & bookcases", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["sb-storage-oeuf-mini-library", "sb-storage-oliver-wall-shelving", "sb-storage-cc-clara-wall-shelf", "sb-storage-cc-playhouse-bookcase", "sb-storage-cc-bear-book-storage", "sb-storage-cc-bear-shelf", "sb-storage-cc-aria-wave", "sb-storage-cc-aria-3-tier", "sb-storage-cc-aria-5-tier"] },
      { label: "Toy boxes & crates", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["sb-storage-oliver-storage-box", "sb-storage-ltv-toy-box", "sb-storage-cc-clara-storage-box", "sb-storage-cc-beaumont-box", "sb-storage-liewood-dino", "sb-storage-liewood-peach"] },
    ],
  },
  {
    slug: "little-christmas-wardrobe",
    title: "The Little Christmas Wardrobe",
    searchTitle: "Mamas & Papas baby Christmas clothes",
    instagram: "The Little Christmas Wardrobe 🎄\n\n22 festive pieces for little ones, from first Christmas sleepsuits to Christmas Day outfits and cosy jumpers. Think berry reds, bows, cream knits and plenty of Santa 🎅\n\nEvery piece is linked on the site, and prices and stock can change quickly, so check the site before you buy.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop 🛍️\n\n#christmasoutfit #babysfirstchristmas #christmasbaby #babyclothes #ukmum",
    // Back to full prices on 2026-12-09: the Mamas & Papas sale ended late on Sunday 6 Dec 2026.
    published: "2026-12-03",
    updated: "2026-12-09",
    section: "outfits",
    season: "Christmas 2026",
    boardImage: "/edits/little-christmas-wardrobe-26-full-board-1.png",
    moreBoards: ["/edits/little-christmas-wardrobe-26-full-board-2.png", "/edits/little-christmas-wardrobe-26-full-board-3.png"],
    cardImage: "/edits/little-christmas-wardrobe-26-full-card.png",
    shareImage: "/edits/little-christmas-wardrobe-26-full-share.png",
    palette: ["#7A1F35", "#E8B7BD", "#FBF6EA", "#C9A24A"],
    description:
      "Baby Christmas clothes from Mamas & Papas, on three boards: sleepsuits and first Christmas pieces, Christmas Day outfits and Christmas jumpers. 22 pieces, every one linked, with what each costs.",
    looks: [
      { label: "Christmas Day Outfits", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["mp-lcw-wreath-set", "mp-lcw-red-bow-cardigan-set", "mp-lcw-mr-santa-set", "mp-lcw-cord-bloomer-set", "mp-lcw-green-bow-dress", "mp-lcw-velour-romper", "mp-lcw-berry-dungarees-set", "mp-lcw-red-xmas-top-leggings"] },
      { label: "Sleepsuits & First Christmas", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["mp-lcw-first-xmas-bodysuit", "mp-lcw-first-xmas-aio", "mp-lcw-first-xmas-bunny-aio", "mp-lcw-berry-bow-aio", "mp-lcw-santa-print-aio", "mp-lcw-printed-zip-sleepsuit", "mp-lcw-red-stripe-pyjamas", "mp-lcw-pom-pom-booties"] },
      { label: "Christmas Jumpers", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["mp-lcw-santa-jumper", "mp-lcw-bunny-bow-jumper", "mp-lcw-hohoho-jumper", "mp-lcw-candy-cane-sweatshirt", "mp-lcw-santa-van-sweatshirt", "mp-lcw-icon-sweat-set"] },
    ],
  },
  {
    slug: "babys-first-christmas",
    title: "Baby's First Christmas: Part Two",
    searchTitle: "Baby's first Christmas gifts by budget",
    instagram: "Baby's First Christmas: Part Two 🎄\n\nMore gift ideas, this time sorted by budget: 23 gift ideas for a baby's first Christmas, all from Scandiborn, on three boards: under £30 from £17.56, under £50, and the big gifts from £50.96 to £139.99. Wooden toys, activity tables, soft play, a ball pit and ride-ons.\n\nMost are in the Scandiborn Black Friday sale at the moment, so I've shown the sale price and what it was. Every piece and its price is on the site, and a couple were out of stock when I checked.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#babysfirstchristmas #christmasgifts #babygifts #toddlergifts #ukmum",
    note: "Most pieces are in Scandiborn's Black Friday sale at the moment. The sale prices could end without notice, so check the price on Scandiborn's page. The Little Dutch Farm Musical TV is out of stock at Scandiborn at the moment, but it says it is expected soon. The Little Dutch Multi-activity Baby Walker, Fairy Garden is out of stock too. If you click through, Scandiborn's page may let you sign up to be told when each one is back.",
    // Sixteen pieces carry sale flags from Gemma's price list of 1 Dec 2026 (see data/products.ts).
    // Black Friday offers can end without notice: when one does, go back to the full price.
    published: "2026-12-01",
    section: "gifts",
    season: "Christmas 2026",
    boardImage: "/edits/babys-first-christmas-26-board-1.png",
    cardImage: "/edits/babys-first-christmas-26-card.png",
    moreBoards: ["/edits/babys-first-christmas-26-board-2.png", "/edits/babys-first-christmas-26-board-3.png"],
    palette: ["#D0505E", "#F7F1E3", "#5A3A4A", "#E3A83B"],
    description:
      "Part two of my baby's first Christmas gift ideas: 23 gifts from Scandiborn, from \u00a317.56: wooden toys, activity tables, soft play and ride-ons, sorted by budget into under \u00a330, under \u00a350 and from \u00a350. Every piece linked, with what each costs.",
    looks: [
      { label: "Under £30", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["sb-bfc-my-first-toy-box", "sb-bfc-building-blocks", "sb-bfc-trixie-lion-stacker", "sb-bfc-sound-puzzle", "sb-bfc-hammer-bench-safari", "sb-bfc-farm-musical-tv", "sb-bfc-crawl-tunnel", "sb-bfc-puppy-pull-along"] },
      { label: "Under £50", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["sb-bfc-marine-activity-centre", "sb-bfc-shape-sorter-bus", "sb-bfc-lovelight-drake", "sb-bfc-lovelight-billy", "sb-bfc-mushie-shape-sorter", "sb-bfc-climbing-triangle", "sb-bfc-pink-car-wagon", "sb-bfc-diditrike-giraffe"] },
      { label: "From £50", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["sb-bfc-globber-baby-walker", "sb-bfc-activity-table", "sb-bfc-cloudbox", "sb-bfc-multi-activity-walker", "sb-cuddleco-ball-pit-tuscany", "sb-bfc-trike-4-in-1", "sb-bfc-soft-play-set"] },
    ],
  },
  {
    slug: "matching-grinch-pjs",
    title: "Matching Christmas PJs",
    // Subtitle from Gemma: "The Grinch Edit · two sets, two different shops". There is no
    // subtitle field on an edit yet, so it is not shown anywhere.
    searchTitle: "Matching Grinch pyjamas for baby and adults",
    instagram: "Struggling to find matching Christmas PJs in stock for the whole family? 🎄 Same here, so I went to two shops for ours 🙌\n\nThe baby Grinch set is from George (£10, first size up to 3 years) and the grown-ups' unisex Grinch set is from Matalan (£16.50). Not an official matching set, but they go together perfectly for Christmas Eve photos 💚❤️\n\nThe grown-ups' set is on sale at the moment, and I've said so on the site 🏷️\n\nEvery piece is linked on the site 🤍\n\nStyled by me in Cumbria ✨\n\n#christmaspyjamas #matchingpyjamas #familypyjamas #grinch #christmaseve",
    pieceNotes: {
      "george-grinch-pyjamas-baby": "Baby: first size to 2 to 3 years. Check your size on George's page.",
      "matalan-grinch-family-pyjamas": "Grown-ups: unisex, sizes M to 2XL.",
    },
    note: "The Matalan set is on sale at the moment, so that price may change. The George set was £8 in the sale last week and is £10 now; both prices were checked on 1 December.",
    // Prices and stock as Gemma checked them on 25 Nov 2026. The board says "first size to
    // 2-3 years" while the page says that size has sold out: the board may need re-exporting.
    published: "2026-11-26",
    updated: "2026-12-01",
    plannedFor: "Before Christmas Eve",
    section: "outfits",
    boardImage: "/edits/matching-grinch-pjs-26-board.png",
    season: "Christmas 2026",
    palette: ["#4F8A4B", "#B83A4B", "#F1E9D8", "#E3A83B"],
    description: "Can't find matching Christmas pyjamas in stock for the whole family? Mix and match — a baby Grinch set from George and a unisex grown-ups' Grinch set from Matalan.",
    intro: "Struggling to find matching Christmas PJs in stock for the whole family? Same here, so I went to two shops for ours. The baby Grinch set is from George and the grown-ups' unisex Grinch set is from Matalan. Not an official matching set, but they go together perfectly for Christmas Eve photos.",
    looks: [
      {
        label: "Matching Grinch pyjamas",
        kind: "outfit",
        noun: "family set",
        perPiece: true,
        productIds: ["george-grinch-pyjamas-baby", "matalan-grinch-family-pyjamas"],
      },
    ],
  },
  {
    slug: "christmas-gifts",
    title: "Christmas Gifts",
    searchTitle: "Toddler Christmas gifts from Mabel & Fox",
    // Prices and links as Gemma sent them on 20 Nov 2026; she checked the links after publishing.
    instagram: "Christmas Gifts from Mabel & Fox 🎁\n\n31 gift ideas for babies, toddlers and bigger kids, from £3.95, over six boards: pretend play, gifts for babies, music and play, presents for bigger kids, a little sparkle and little extras.\n\nEvery piece and its price is on the site, and the Little Dutch gift box set is in the sale at the moment, so I've said so.\n\nMy code THEARCH takes 5% off at Mabel & Fox on orders over £30 (one use per customer, not on sale items).\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#christmasgifts #giftsforkids #toddlergifts #christmasgiftideas #ukmum",
    tiktokHook: "31 Christmas gift ideas for kids and toddlers, from £3.95",
    tiktok: "31 Christmas gift ideas for babies, toddlers and bigger kids from Mabel & Fox, from £3.95: pretend play, music, sparkle and little extras. Every piece and price on thearchedits.co.uk (link in my Instagram bio). Code THEARCH: 5% off at Mabel & Fox, orders over £30, one use per customer, not on sale items.\n\n#christmasgifts #giftsforkids #toddlergifts #christmasgiftideas #ukmum",
    note: "The Little Dutch gift box set is in the sale at Mabel & Fox at the moment, so that price may change.",
    published: "2026-11-20",
    section: "gifts",
    season: "Christmas 2026",
    boardImage: "/edits/christmas-gifts-26-board-1.png",
    cardImage: "/edits/christmas-gifts-26-card.png",
    moreBoards: [
      "/edits/christmas-gifts-26-board-2.png",
      "/edits/christmas-gifts-26-board-3.png",
      "/edits/christmas-gifts-26-board-4.png",
      "/edits/christmas-gifts-26-board-5.png",
      "/edits/christmas-gifts-26-board-6.png",
    ],
    palette: ["#8B1A3A", "#E3A83B", "#F1E9D8", "#8FA383"],
    description:
      "31 Christmas gift ideas for kids and toddlers from Mabel & Fox, from £3.95: pretend play, gifts for babies, music and play, presents for bigger kids, a little sparkle and small extras. Every piece linked, with what each costs.",
    looks: [
      { label: "Pretend play", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["mf-gifts-bread-box", "mf-gifts-coffee-maker", "mf-gifts-hair-salon", "mf-gifts-noa-pram", "mf-gifts-walking-cat", "mf-gifts-take-care-bunny"] },
      { label: "For babies", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["mf-gifts-ring-stacker", "mf-gifts-wobble-fox", "mf-gifts-baby-gym", "mf-gifts-fox-gift-set", "mf-gifts-pop-up-music"] },
      { label: "Music & play", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["mf-gifts-xylo-bench", "mf-gifts-drum", "mf-gifts-piano", "mf-gifts-wooden-farm", "mf-gifts-ramp-racer"] },
      { label: "For bigger kids", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["mf-gifts-instant-camera", "mf-gifts-unicorn-walkie", "mf-gifts-toniebox2-teal", "mf-gifts-art-caddy", "mf-gifts-sepp-table"] },
      { label: "A little sparkle", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["mf-gifts-cups", "mf-gifts-sequin-bag", "mf-gifts-fairy-wings", "mf-gifts-fairy-wand", "mf-gifts-mushroom-house"] },
      { label: "Little extras", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["mf-gifts-skydiver", "mf-gifts-bath-book", "mf-gifts-christmas-mice", "mf-gifts-campervan", "mf-gifts-scooter"] },
    ],
  },
  {
    slug: "christmas-at-ff",
    title: "Christmas at F&F",
    searchTitle: "F&F baby Christmas clothes",
    instagram: "Christmas at F&F 🎄\n\nTwo boards of Christmas pieces for babies from F&F, from £6: cardigan and bodysuit sets, cord trousers, a fleece jacket and booties on the first, then pudding print pyjamas, a Santa dress, an elf sleepsuit and reindeer dungarees on the second.\n\nEvery piece and its price is on the site. Some sizes were already selling out when I checked, so it's worth looking at your size first.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#christmasoutfit #babychristmas #ffclothing #firstchristmas #ukmum",
    tiktokHook: "Baby Christmas clothes from F&F, from £6",
    tiktok: "Christmas pieces for babies from F&F, from £6: cardigan sets, pudding pyjamas, a Santa dress, an elf sleepsuit and more. Every piece and price on thearchedits.co.uk (link in my Instagram bio).\n\n#christmasoutfit #babychristmas #ffclothing #firstchristmas #ukmum",
    note: "F&F is Tesco's clothing range. Some sizes had already sold out when I checked on 11 November, so check your size on Tesco's page before you buy.",
    section: "outfits",
    season: "Christmas 2026",
    published: "2026-11-11",
    boardImage: "/edits/christmas-at-ff-26-board-1.png",
    moreBoards: ["/edits/christmas-at-ff-26-board-2.png"],
    cardImage: "/edits/christmas-at-ff-26-card.png",
    shareImage: "/edits/christmas-at-ff-26-share.png",
    palette: ["#B9855F", "#701C30", "#F1E9D8", "#E3A83B"],
    description:
      "Baby Christmas clothes from F&F, from £6: cardigan and bodysuit sets, cord trousers, a fleece jacket, booties, pudding print pyjamas, a Santa dress, an elf sleepsuit and reindeer dungarees. Every piece linked, with what each costs.",
    looks: [
      { label: "Christmas at F&F", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["ff-gingham-bodysuit-cardigan-tights", "ff-burgundy-cardigan-bodysuit-tights", "ff-jumper-cord-trousers-brown", "ff-bodysuit-dungarees-brown", "ff-fleece-print-jacket-white", "ff-festive-friends-sweatshirt-joggers", "ff-reindeer-booties", "ff-first-christmas-booties"] },
      { label: "Festive fun at F&F", kind: "shortlist", perPiece: true, choose: "", hideTotal: true, productIds: ["ff-bodysuit-leggings-socks-ecru", "ff-festive-treat-sleepsuit", "ff-happy-holidays-sweatshirt-leggings", "ff-elf-sleepsuit-hat", "ff-santa-dress-tights", "ff-revere-pyjamas-comforter", "ff-borg-reindeer-dungarees-set"] },
    ],
  },
  {
    slug: "christmas-at-hm",
    title: "Christmas at H&M",
    searchTitle: "H&M baby and toddler Christmas clothes",
    instagram: "Christmas at H&M 🎄\n\nTwo boards of Christmas outfits for babies and toddlers from H&M, from £6.99: velvet and velour for the party, tartan with tan boots, a tulle dress, a tree jumper with cords, bear pyjamas, snowman knits and a gingham dress with a velvet bow.\n\nEvery piece and its price is on the site, and where something is in the sale I've said so.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#christmasoutfit #babychristmas #toddlerchristmas #hmkids #ukmum",
    tiktokHook: "Christmas outfits for babies and toddlers at H&M, from £6.99",
    tiktok: "Christmas outfits for babies and toddlers from H&M, from £6.99: velvet and velour, tartan, a tree jumper, bear pyjamas and more. Every piece and price on thearchedits.co.uk (link in my Instagram bio).\n\n#christmasoutfit #babychristmas #toddlerchristmas #hmkids #ukmum",
    note: "The boots in the last look on the first board are on offer at the moment, so that price may change. H&M also shows a lower price to members on some pieces; I've used the normal price. The tights and hair clips are sold in packs of two, so the price is for the pair.",
    section: "outfits",
    season: "Christmas 2026",
    published: "2026-11-04",
    boardImage: "/edits/christmas-at-hm-26-board-1.png",
    moreBoards: ["/edits/christmas-at-hm-26-board-2.png"],
    cardImage: "/edits/christmas-at-hm-26-card.png",
    shareImage: "/edits/christmas-at-hm-26-share.png",
    palette: ["#701C30", "#C98C99", "#F1E9D8", "#E3A83B"],
    description:
      "Christmas outfits for babies and toddlers from H&M, from £6.99: a velvet and velour party look, tartan with tan boots, a tulle dress, a tree jumper with cords, bear pyjamas, snowman knits and a gingham dress with a velvet bow. Every piece linked, with what each costs.",
    looks: [
      { label: "Velvet and velour", productIds: ["hm-velour-set-red", "hm-white-tights-2pack", "hm-red-barefoot-mary-janes"] },
      { label: "My first holiday", productIds: ["hm-my-first-holiday-set", "hm-wool-knit-bootees-red"] },
      { label: "Tartan and tan boots", productIds: ["hm-red-check-bodysuit-set", "hm-beige-moccasins"] },
      { label: "Tulle party dress", productIds: ["hm-tulle-hearts-dress", "hm-red-ballet-flats", "hm-burgundy-tights-2pack"] },
      { label: "Tree jumper and cords", productIds: ["hm-fir-tree-jumper", "hm-cord-joggers-dark-red", "hm-brown-waterproof-boots"] },
      { label: "Red print and bear slippers", productIds: ["hm-red-christmas-bodysuit-set", "hm-fluffy-slippers-beige"] },
      { label: "Bow top and leggings", productIds: ["hm-red-bows-blouse-set"] },
      { label: "Navy bear pyjamas", productIds: ["hm-navy-christmas-pyjamas", "hm-soft-slippers-light-beige"] },
      { label: "Snowman knits", productIds: ["hm-snowman-knit-set"] },
      { label: "Gingham dress and velvet bow", productIds: ["hm-gingham-muslin-dress", "hm-velvet-bow-clips-2pack"] },
      { label: "Red collared sleepsuit", productIds: ["hm-red-collared-sleepsuit"] },
    ],
  },
  {
    slug: "christmas-arch-eve-box",
    title: "The Christmas Arch: Christmas Eve Box",
    searchTitle: "Christmas Eve box ideas for babies and toddlers",
    instagram: "The Christmas Arch: Christmas Eve Box 🎄\n\nEight things for a baby or toddler's Christmas Eve box, from £7.20: a treat plate for Santa and Rudolph, matching-style pyjamas in red stripe or gingham, a Christmas book, a letter to hang on the tree, a Santa cam decoration, a gingerbread puzzle and the box to keep it all in.\n\nBoth pairs of pyjamas are on offer at the moment, and every price is on the page.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#christmaseve #christmaseveboxideas #christmasevebox #toddlerchristmas #ukmum",
    tiktokHook: "Christmas Eve box ideas for babies and toddlers, from £7.20",
    tiktok: "Eight things for a baby or toddler's Christmas Eve box, from £7.20: pyjamas, a book, a treat plate for Santa and more. Every price on thearchedits.co.uk (link in my Instagram bio).\n\n#christmaseve #christmasevebox #toddlerchristmas #christmasgifts #ukmum",
    note: "Both pairs of pyjamas are on offer at the moment, so those prices may change. The Mamas & Papas Christmas Eve Plate can be personalised on Mabel & Fox's page, and the maker lists the gingerbread puzzle from 12 months.",
    section: "gifts",
    season: "Christmas 2026",
    published: "2026-11-02",
    boardImage: "/edits/christmas-arch-eve-box-26-board.png",
    palette: ["#2F6B4F", "#8DB39D", "#B83A4B", "#E3A83B"],
    description:
      "Eight ideas for a baby or toddler's Christmas Eve box, from £7.20: a treat plate for Santa, two pairs of Christmas pyjamas, a Christmas book, a plush letter, a Santa cam decoration, a gingerbread puzzle and a box to keep it in. Every piece linked, with what each costs.",
    looks: [
      {
        label: "Eve box ideas",
        kind: "shortlist",
        perPiece: true,
        choose: "",
        productIds: ["mf-mp-christmas-eve-plate", "mf-brown-bear-twelve-days", "mp-red-stripe-jersey-pyjamas", "mp-collared-gingham-pyjamas", "mp-xmas-eve-box-2026", "mf-cottonhead-father-christmas-cam", "my1y-gingerbread-puzzle", "mp-plush-letter-decoration"],
      },
    ],
  },
  {
    slug: "christmas-arch-first-christmas",
    title: "The Christmas Arch: Baby's First Christmas",
    searchTitle: "Baby's first Christmas gift ideas",
    instagram: "The Christmas Arch: Baby's First Christmas 🎄\n\nNine gift ideas for a baby's first Christmas, from £9: an activity cube, a rocking horse, a ball pit, a pull-along train that can be personalised, the winter edition of Guess How Much I Love You, a newborn gift box, a pull-along puppy, a spiral tower and an activity walker.\n\nI've put each maker's recommended age on the page, so check it before you buy. Every piece is linked on the site.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#babysfirstchristmas #christmasgifts #babygifts #firstchristmas #ukmum",
    tiktokHook: "Baby's first Christmas gift ideas, from £9",
    tiktok: "Nine gift ideas for a baby's first Christmas, from £9: a rocking horse, a ball pit, an activity walker, a pull-along puppy and more. Prices, and the maker's recommended age where there is one, on every piece at thearchedits.co.uk (link in my Instagram bio).\n\n#babysfirstchristmas #christmasgifts #babygifts #firstchristmas #ukmum",
    pieceNotes: {
      "sb-activity-cube-safari": "Every side of this one has something to turn, slide or spot, and I love the soft safari colours.",
      "sb-rocking-horse-mila": "That pink stripe is so pretty. A cotton canvas rocking horse with a soft saddle and a little cotton tail.",
      "sb-cuddleco-ball-pit-tuscany": "A soft ball pit in a blush shade, balls included. It ships directly from the brand, so it may arrive separately.",
      "my1y-blue-pull-along-train": "A wooden train with a name on it, which makes it feel extra special. The maker lists it from 12 months.",
      "mp-guess-how-much-winter": "The winter edition of Guess How Much I Love You, and a sweet one to pop in a stocking.",
      "mp-taf-newborn-gift-box": "A gift box with 12 newborn toys inside, wrapped and ready to give.",
      "mf-dudley-pull-along-dog": "I couldn't leave this one out. A soft pull-along puppy with wooden wheels and a little lead. The maker lists it for ages 3 and over.",
      "sb-spiral-tower-pink": "Pink, sage and mustard together is so pretty. Three balls roll down the tiers. Recommended age from 10 months.",
      "sb-multi-activity-walker-farm": "A wooden walker with a little farm scene on the front, in soft sage and wood tones. Recommended age from 12 months, and an adult needs to assemble it."
    },
    note: "Age guidance varies from piece to piece, so check each maker's recommended age on the shop's page before you buy. The pull-along dog is listed by Mabel & Fox for ages 3 and over. The train is on offer at the moment, so the price may change, and the ball pit ships directly from the brand, so it may arrive separately. The train comes personalised with a name.",
    section: "gifts",
    season: "Christmas 2026",
    published: "2026-11-03",
    updated: "2026-11-04",
    boardImage: "/edits/christmas-arch-first-christmas-26-board.png",
    palette: ["#B83A4B", "#8FA383", "#E3A83B", "#F1E9D8"],
    ginghamSides: "red",
    intro: "A baby's first Christmas is a big one, and it's lovely to have something small to unwrap. I've pulled together nine gift ideas for a first Christmas, from a book at £8.99 to a rocking horse at £109.95, with every price on the page. Where the maker gives a recommended age I've put it alongside the piece, so you can choose for the age of your baby.",
    description:
      "Nine gift ideas for a baby's first Christmas, from £9: an activity cube, a rocking horse, a ball pit, a pull-along train, a winter edition of Guess How Much I Love You, a newborn gift box, a pull-along puppy, a spiral tower and an activity walker. Every piece linked, with what each costs.",
    looks: [
      {
        label: "Gift ideas",
        kind: "shortlist",
        perPiece: true,
        choose: "",
        productIds: ["mp-guess-how-much-winter", "my1y-blue-pull-along-train", "sb-spiral-tower-pink", "mp-taf-newborn-gift-box", "mf-dudley-pull-along-dog", "sb-activity-cube-safari", "sb-cuddleco-ball-pit-tuscany", "sb-multi-activity-walker-farm", "sb-rocking-horse-mila"],
      },
    ],
  },
  {
    slug: "tried-and-loved",
    title: "Tried & Loved",
    searchTitle: "Baby essentials we used with two children",
    instagram: "Tried & Loved 🤍 What products we actually used with our two boys\n\nPushchairs, a bedside crib, a highchair, a sound machine, a Grobag and a blanket I'll keep forever. I've written a few words on each one on the site, from £14.\n\nIt's what we used in our own home, not advice. For anything to do with sleep, always follow the manufacturer's instructions and the Lullaby Trust's safer sleep guidance.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#babyessentials #pushchair #babygear #nursery #ukmum",
    tiktokHook: "What we actually used with our two boys",
    tiktok: "Pushchairs, a bedside crib, a highchair, a Grobag and a blanket I'll keep forever. A few words on each one at thearchedits.co.uk, from £14. It's what we used in our own home, not advice: for sleep products, always follow the manufacturer's instructions and the Lullaby Trust's safer sleep guidance.\n\n#babyessentials #newbornessentials #nursery #mumof2 #ukmum",
    pieceCaptions: [
      {
            "label": "Lunar bedside crib",
            "caption": "Lunar Bedside Crib in Oatmeal from Silver Cross, £175. I used this from the day we came home from hospital until it was time to put our youngest in his own room. It's gorgeous, very easy to fold down, and comes with a travel bag.\n\nStyled by me in Cumbria\n\n#bedsidecrib #babyessentials #newborn #nursery #ukmum"
      },
      {
            "label": "Pop 2 stroller",
            "caption": "Pop 2 Cobble Stroller from Silver Cross, £195. I love this one and have been using it since my eldest was a year old. It's been on multiple holidays with us and will be used when our youngest gets a little older. The colour is just fab.\n\nStyled by me in Cumbria\n\n#stroller #babyessentials #travelwithbaby #pushchair #ukmum"
      },
      {
            "label": "Ocarro 2 pushchair bundle",
            "caption": "Ocarro 2 Essential Pushchair Bundle in Crema from Mamas & Papas, £999. I had the original Ocarro, in grey and silver, and I used it for both my children. This is the new version, and I'd choose this lovely colour now. The bundle includes the car seat adaptors, which were a godsend.\n\nStyled by me in Cumbria\n\n#pushchair #babyessentials #mamasandpapas #nursery #ukmum"
      },
      {
            "label": "Sound machine",
            "caption": "Smart Baby Sound Machine with app remote control from Momcozy, £42.99. Used this for both children, every night and for naps. Love that it can be controlled through an app on my phone.\n\nStyled by me in Cumbria\n\n#babyessentials #nursery #newborn #momcozy #ukmum"
      },
      {
            "label": "Nova highchair",
            "caption": "Nova Birth to 12 Years Complete Highchair Package in Grey/Oak from Tutti Bambini, £249. Bought for my second, and it's been great so far. The newborn attachment was great when they were so little, and we all wanted to sit round and have dinner as a family.\n\nStyled by me in Cumbria\n\n#highchair #babyessentials #weaning #nursery #ukmum"
      },
      {
            "label": "Chenille blanket",
            "caption": "Chenille Blanket in Mustard Moon/Star from Mamas & Papas, £14.40 in the sale, and £6.50 extra to personalise. I absolutely love this blanket. I find it so cosy. I have it in blue and mustard, and I had it personalised, so I'll keep it forever as a keepsake.\n\nStyled by me in Cumbria\n\n#babyblanket #keepsake #babyessentials #nursery #ukmum"
      },
      {
            "label": "Grobag",
            "caption": "The Original Grobag Swaddlebag from Tommee Tippee, from £19.99. I used the Grobag in the 0 to 3 months and 3 to 6 months sizes, in both 1.0 tog and 2.5 tog. For sleep products, always follow the manufacturer's instructions and the Lullaby Trust's safer sleep guidance.\n\nStyled by me in Cumbria\n\n#grobag #babyessentials #newborn #nursery #ukmum"
      }
    ],
    pieceNotes: {
      "sc-lunar-bedside-crib": "I used this from the day we came home from hospital until it was time to put our youngest in his own room. It's gorgeous, very easy to fold down, and comes with a travel bag.",
      "sc-pop-2-cobble": "I love this one and have been using it since my eldest was a year old. It's been on multiple holidays with us and will be used when our youngest gets a little older. The colour is just fab.",
      "mc-baby-sound-machine": "Used this for both children, every night and for naps. Love that it can be controlled through an app on my phone.",
      "mp-ocarro2-essential-crema": "I had the original Ocarro, in grey and silver, and I used it for both my children. This is the new version, and I'd choose this lovely colour now. The bundle includes the car seat adaptors, which were a godsend.",
      "tb-nova-highchair-package": "Bought for my second, and it's been great so far. The newborn attachment was great when they were so little, and we all wanted to sit round and have dinner as a family.",
      "mp-chenille-blanket-moon-star": "I absolutely love this blanket. I find it so cosy. I have it in blue and mustard, and I had it personalised, so I'll keep it forever as a keepsake.",
      "tt-original-grobag-swaddlebag": "I used the Grobag in the 0 to 3 months and 3 to 6 months sizes, in both 1.0 tog and 2.5 tog."
    },
    note: "Everything here is what we used with our two boys, in our own home. It is not advice. For sleep products especially, always follow the manufacturer's instructions and the Lullaby Trust's safer sleep guidance. The Ocarro 2 is the newer version of the Ocarro I had. Several of these are in sales at the moment, so the price shown may change, and the Grobag price depends on the size and tog. The blanket can be personalised for an extra £6.50.",
    section: "nursery",
    season: "Winter 2026",
    published: "2026-10-29",
    updated: "2026-10-29",
    boardImage: "/edits/tried-and-loved-26-board.png",
    palette: ["#E7DCC4", "#8B6F55", "#7E97A8", "#C9A24B"],
    ginghamSides: "ecru",
    description:
      "What we actually used with our two boys: a bedside crib, two pushchairs, a highchair, a sound machine, a Grobag and a blanket, with a few words from me on each one and what it costs.",
    looks: [
      {
        label: "What we used",
        kind: "shortlist",
        perPiece: true,
        choose: "",
        productIds: ["mp-chenille-blanket-moon-star", "tt-original-grobag-swaddlebag", "mc-baby-sound-machine", "sc-lunar-bedside-crib", "sc-pop-2-cobble", "tb-nova-highchair-package", "mp-ocarro2-essential-crema"],
      },
    ],
  },
  {
    slug: "christmas-arch-matching-pjs",
    title: "The Christmas Arch: Matching PJs at Next",
    searchTitle: "Next matching family Christmas pyjamas",
    instagram: "Matching family Christmas pyjamas 🎄 The Christmas Arch: Matching PJs at Next\n\nEcru stamps pyjamas for all the family, not forgetting the dog: women's, men's, children's from 9 months to 16 years, a baby sleepsuit and pet pyjamas.\n\nEach piece is from £9 to £28, and the whole family comes to £90 to £99, depending on sizes. Every piece is linked on the site.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#matchingpyjamas #familypyjamas #christmaspyjamas #christmaseve #ukmum",
    note: "All five pieces are the same ecru stamps print from Next, so the whole family, and the dog, can match. The children's set and the baby sleepsuit are priced by size, which is why some prices show a range.",
    section: "outfits",
    season: "Christmas 2026",
    published: "2026-10-21",
    updated: "2026-10-21",
    boardImage: "/edits/christmas-arch-matching-pjs-26-board.png",
    palette: ["#F1E9D8", "#C0392B", "#2F6B4F", "#E3A83B"],
    description:
      "Matching Christmas pyjamas for the whole family from Next, all in the same ecru stamps print: women's, men's, children's from 9 months to 16 years, a baby sleepsuit and pet pyjamas. Every piece linked, with what each costs and what the whole family comes to.",
    looks: [
      {
        label: "The whole family",
        kind: "outfit",
        noun: "family set",
        perPiece: true,
        productIds: ["next-stamps-pyjamas-womens", "next-stamps-pyjamas-mens", "next-stamps-pyjamas-children", "next-stamps-sleepsuit-baby", "next-stamps-pyjamas-pet"],
      },
    ],
  },

  {
    slug: "christmas-arch-countdown",
    title: "The Christmas Arch: The Countdown",
    searchTitle: "Advent calendars for babies and children",
    instagram: "The Christmas Arch: The Countdown 🎄\n\nSeven advent calendars for the little ones, from £22 to £62: a green gingham hanging one, a calico one, a gingerbread house, a wooden house with 24 drawers, a velvet tree, a dinosaur one and a Mimi & Lula one with 24 hair accessories behind the doors.\n\nSeveral can be personalised with a name. With the two Mabel & Fox calendars, my code THEARCH takes 5% off orders over £30 (one use per customer, not on sale items or furniture).\n\nEvery piece is linked on the site.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#adventcalendar #christmascountdown #personalisedgifts #christmasgifts #ukmum",
    offer: "5% off the two Mabel & Fox calendars with code THEARCH. On orders over £30, one use per customer, not on sale items or furniture.",
    note: "The green gingham, dinosaur, tree and wooden house calendars can be personalised with a name. Most come with empty pockets or drawers for you to fill, while the Mimi & Lula one comes with its 24 hair accessories. The green gingham calendar from Mabel & Fox is out of stock at the moment and due back on Friday 23 October.",
    section: "gifts",
    season: "Christmas 2026",
    published: "2026-10-19",
    updated: "2026-10-19",
    boardImage: "/edits/christmas-arch-countdown-26-board.png",
    palette: ["#2F5A45", "#7A1F35", "#E8D8CC", "#C9A87A"],
    description:
      "Seven advent calendars for babies, toddlers and children, from £22 to £62: fabric, wooden and gingerbread house styles, a velvet tree, a dinosaur one and a hair accessory one, with several that can be personalised. Every one linked, with what each costs.",
    looks: [
      {
        label: "Advent calendars",
        kind: "shortlist",
        choose: "",
        productIds: [
          "jjmb-gingerbread-house-advent", "mp-calico-advent-calendar", "mf-mimi-lula-advent", "mf-green-gingham-advent",
          "my1y-fabric-tree-advent", "my1y-dinosaur-advent", "my1y-gingerbread-advent-house",
        ],
      },
    ],
  },

  {
    slug: "christmas-arch-traditions",
    title: "The Christmas Arch: Traditions",
    searchTitle: "Personalised Christmas stockings and sacks",
    instagram: "5% off Mabel & Fox is live 🎄 Use my code THEARCH\n\nI'm sharing this one again because my discount code now works. Use THEARCH at the Mabel & Fox checkout for 5% off orders over £30 (one use per customer, not on sale items or furniture).\n\nThe Christmas Arch: Traditions is all from Mabel & Fox: gingham stockings in four colours, a ruffle basket and a big red bow, all of which can be personalised, plus a Christmas Eve plate, a My First Christmas bauble and Rosa and her festive friends for the tree.\n\nFrom £15, with every piece linked on the site.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#discountcode #christmaseve #personalisedgifts #christmasdecor #ukmum",
    tiktokHook: "Personalised Christmas stockings, from £27.99",
    tiktok: "Personalised gingham Christmas stockings in green, beige, pink and blue, with a velvet bow and a name stitched on it. £27.99 each. The red sold out, so grab your colour. Link in my Instagram bio.\n\nUse code THEARCH for 5% off Mabel & Fox orders over £30 (one use per customer, not on sale items or furniture).\n\n#personalisedstocking #christmasstocking #christmaseve #christmastraditions #ukmum",
    pins: [
      { label: "The whole edit", title: "Personalised Christmas Eve traditions: gingham stockings, basket, plate and more from £15", description: "Christmas Eve touches to build your family traditions, from £15. Gingham stockings in four colours, a ruffle basket and a bow that can all be personalised with a name, plus a Christmas Eve plate, a My First Christmas 2026 bauble and Little Dutch tree decorations. Everything is from Mabel & Fox, so it arrives in one delivery. Every piece is linked at thearchedits.co.uk", tags: "#christmaseve #personalisedgifts #christmastraditions #christmasdecor #ukmum" },
      { label: "Gingham stocking", title: "Personalised gingham Christmas stocking with velvet bow in four colours, £27.99", description: "A personalised Christmas stocking in gingham with a velvet bow and a name stitched on it, £27.99, in green, beige, pink or blue. A pretty, traditional stocking for hanging on the mantel or the end of the bed on Christmas Eve. From Mabel & Fox, linked at thearchedits.co.uk", tags: "#personalisedstocking #christmasstocking #christmaseve #stockingfillers #ukmum" },
      { label: "Gingham bow", title: "Personalised red gingham Christmas bow for the door or tree, £29.99", description: "A big red gingham bow with a name embroidered on the tail, £29.99. Hang it on the front door, the Christmas tree or the stair rail for a traditional gingham Christmas look. From Mabel & Fox, linked at thearchedits.co.uk", tags: "#christmasbow #christmasdecor #personalisedgifts #christmastraditions #ukmum" },
      { label: "Gingham ruffle basket", title: "Personalised olive green gingham ruffle basket for Christmas Eve, £22.99", description: "A personalised ruffle basket in olive green gingham with a name embroidered on the front, £22.99. Use it for a Christmas Eve box or leave it by the tree for the toys. From Mabel & Fox, linked at thearchedits.co.uk", tags: "#christmaseve #personalisedgifts #nurserydecor #christmasdecor #ukmum" },
      { label: "Christmas Eve plate", title: "Mamas & Papas Christmas Eve plate for Santa, treats and a carrot, £15", description: "A Mamas & Papas Christmas Eve plate, £15, for leaving out Santa's treats and a carrot for the reindeer. A keepsake you can bring out every year as part of your Christmas Eve routine. From Mabel & Fox, linked at thearchedits.co.uk", tags: "#christmaseve #christmaseveplate #christmastraditions #keepsake #ukmum" },
      { label: "My First Christmas bauble", title: "My First Christmas 2026 bauble by Mamas & Papas, neutral glass bauble, £15", description: "A neutral glass My First Christmas 2026 bauble from Mamas & Papas, £15. A keepsake for a baby's first Christmas tree. From Mabel & Fox, linked at thearchedits.co.uk", tags: "#myfirstchristmas #babyfirstchristmas #christmasbauble #christmasdecor #ukmum" },
      { label: "Rosa tree decorations", title: "Little Dutch Christmas tree decorations in Rosa: snowflake, gingerbread, tree, £29.99", description: "A set of Little Dutch Christmas tree decorations in Rosa, £29.99: a snowflake, a gingerbread man, a Christmas tree and Rosa herself in her festive outfit.. From Mabel & Fox, linked at thearchedits.co.uk", tags: "#christmastree #christmasdecor #littledutch #christmastraditions #ukmum" },
    ],
    pieceCaptions: [
      { label: "Stocking colours picture", caption: "Pick your colour 🎄 Personalised gingham Christmas stockings from Mabel & Fox, in green, beige, pink and blue, each with a velvet bow and a name stitched on. £27.99 each.\n\nThe red has sold out, so if you've got your eye on one, it's worth a look today.\n\nUse code THEARCH for 5% off Mabel & Fox orders over £30 (one use per customer, not on sale items or furniture). Links are in my highlights.\n\nStyled by me in Cumbria 🌈\n\n#personalisedstocking #christmasstocking #christmaseve #christmastraditions #ukmum" },
      { label: "Gingham stocking", caption: "A gingham stocking with a velvet bow, and your little one's name stitched on it, in green, beige, pink or blue. It's my favourite piece from the Mabel & Fox Christmas Arch. £27.99, with the link in my bio.\n\nStyled by me in Cumbria\n\n#personalisedstocking #christmaseve #christmasdecor #stockingfillers #ukmum" },
      { label: "Gingham bow", caption: "A big red gingham bow for the door, the tree or the stair rail, with a name embroidered on the tail. £29.99, with the link in my bio.\n\nStyled by me in Cumbria\n\n#christmasbow #personalisedgifts #christmasdecor #christmastraditions #ukmum" },
      { label: "Gingham ruffle basket", caption: "A gingham ruffle basket in olive green, with a name embroidered on the front. Fill it with Christmas Eve bits, or leave it by the tree for the toys. £22.99, with the link in my bio.\n\nStyled by me in Cumbria\n\n#personalisedgifts #christmaseve #christmasdecor #nurserydecor #ukmum" },
    ],
    note: "The stockings, the ruffle basket and the bow can be personalised with a name. The red stocking, the green gift sack and the Treats for Santa board have sold out at Mabel & Fox, so they are no longer listed here. Everything here is sold by Mabel & Fox, so it comes in one delivery, although some of the pieces are made by other brands such as Mamas & Papas and Little Dutch. Use code THEARCH at the Mabel & Fox checkout for 5% off orders over £30. It is one use per customer and does not apply to sale items or to furniture, Banwood and Scoot N Ride.",
    section: "gifts",
    offer: "5% off at Mabel & Fox with code THEARCH. On orders over £30, one use per customer, not on sale items or furniture.",
    season: "Christmas 2026",
    plannedFor: "Live without photographs while Mabel & Fox confirm that The Arch may use theirs (followed up by email 14 Oct 2026)",
    draft: false,
    published: "2026-10-14",
    updated: "2026-11-06",
    boardImage: "/edits/christmas-arch-traditions-26-board.png",
    moreBoards: ["/edits/christmas-arch-traditions-26-stockings-board.png"],
    cardImage: "/edits/christmas-arch-traditions-26-card.png",
    shareImage: "/edits/christmas-arch-traditions-26-share.png",
    palette: ["#7A1F35", "#6E7F5A", "#E8D8CC", "#C9A87A"],
    description:
      "Christmas Eve touches from Mabel & Fox: gingham stockings in green, beige, pink and blue, a ruffle basket and a bow that can all be personalised, a Christmas Eve plate, a My First Christmas bauble and a set of tree decorations, with what each costs.",
    looks: [
      {
        label: "Christmas Eve",
        kind: "shortlist",
        choose: "",
        productIds: [
          "mf-green-gingham-stocking", "mf-beige-gingham-stocking", "mf-pink-gingham-stocking", "mf-blue-gingham-stocking",
          "mf-gingham-ruffle-basket", "mf-red-gingham-bow", "mf-mp-christmas-eve-plate", "mf-mp-first-christmas-bauble", "mf-little-dutch-rosa-decorations",
        ],
      },
    ],
  },
  {
    slug: "christmas-arch-berry-christmas",
    title: "The Christmas Arch: Berry Christmas",
    searchTitle: "Red Christmas outfits for babies and toddlers",
    instagram: "Berry Christmas 🎄 The second of my Christmas Arch edits, in deeper berry, plum and bottle green.\n\nFour looks: a jolly cream jumper with red leggings and patent T-bar shoes for a baby girl, a Santa jumper with turquoise cords for a baby boy, a burgundy tulle dress with glitter boots for a girl, and an embroidered Christmas tee with striped trousers and white Converse for a boy.\n\nBaby girl £46, baby boy £40.99, girl from £26.48 and boy from £50.50, with every piece linked and priced up on the site. The glitter boots are in the sale, so that price can change.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#christmasoutfit #babychristmas #kidschristmas #christmasjumper #ukmum",
    note: "The H&M pieces are at their normal prices here: H&M take 15% off for members, which brings the trousers and dress to £7.65 and the tights to £5.95. The tights come as a pack of two. The Next glitter boots are in the sale, so their price can change.",
    section: "outfits",
    season: "Christmas 2026",
    published: "2026-10-07",
    updated: "2026-10-12",
    boardImage: "/edits/christmas-arch-berry-christmas-26-board.png",
    palette: ["#7A1F35", "#E8D8CC", "#2F5A55", "#C9A87A"],
    description:
      "Four traditional Christmas outfits for babies and toddlers in berry red, plum and bottle green: a Santa jumper, a Jolly knit set, a tulle party dress, an embroidered Christmas tee and Converse. Styled from Next, H&M, Mamas & Papas and M&S, every piece linked and the whole outfit priced up.",
    // Next, H&M and M&S prices were read by Gemma on 7 Oct. The glitter boots are in the
    // Next sale: re-check them and the Girl total.
    looks: [
      { label: "Baby Girl", ages: "0–18 months", productIds: ["mp-christmas-wreath-set", "next-burgundy-t-bar-shoes"] },
      { label: "Baby Boy", ages: "4–24 months", productIds: ["mp-christmas-santa-jumper", "hm-paper-bag-cord-trousers", "next-tan-touch-fastening-trainers"] },
      { label: "Girl", ages: "1–4 years", productIds: ["hm-tulle-skirt-dress", "hm-2pack-tights-red-beige", "next-gold-glitter-chelsea-boots"] },
      { label: "Boy", ages: "1–3 years", productIds: ["next-berry-embroidered-xmas-tee", "ms-ticking-stripe-trousers-brown", "next-converse-white-infant"] },
    ],
  },
  {
    slug: "christmas-arch-merry-bright",
    title: "The Christmas Arch: Merry and Bright",
    searchTitle: "Bright Christmas outfits for babies and toddlers",
    instagram: "Merry and bright 🎄 The first of my Christmas Arch edits, in reds, pinks and a bit of green.\n\nFour looks: a pink and red My First Christmas outfit for a baby girl, a red and cream one for a baby boy, a reindeer cardigan with polka dot jeans and pink Gazelles for a girl, and a Santa moped tee with checkerboard trousers and green Gazelles for a boy.\n\nBaby girl from £52, baby boy from £44, girl from £78 and boy from £61.50, with every piece linked and priced up on the site.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#christmasoutfit #babychristmas #kidschristmas #myfirstchristmas #ukmum",
    note: "The sleepsuits in the baby looks are sold as packs, four in the girl's look and three in the boy's, so the totals include the whole pack.",
    section: "outfits",
    season: "Christmas 2026",
    published: "2026-10-06",
    updated: "2026-10-21",
    boardImage: "/edits/christmas-arch-merry-bright-26-board-2.png",
    palette: ["#B83A4B", "#F4C6CF", "#2F6B4F", "#F1E9D8"],
    description:
      "Four Christmas outfits for babies and toddlers in reds, pinks and a bit of green: My First Christmas knits and sleepsuits, a reindeer cardigan, a Santa moped tee and Gazelle trainers. Styled from Next and adidas, every piece linked and the whole outfit priced up.",
    // Next and adidas prices were read by Gemma on 6 Oct. Both adidas pairs are on
    // offer (green until 13 Oct): re-check them, the Girl and Boy totals move.
    looks: [
      { label: "Baby Girl", ages: "0–18 months", productIds: ["next-first-xmas-cardigan-pink", "next-berry-bow-sleepsuits-4pack", "next-first-xmas-boots-neutral"] },
      { label: "Baby Boy", ages: "0–18 months", productIds: ["next-first-xmas-cardigan-red", "next-xmas-sleepsuits-3pack", "next-first-xmas-sock-boots-red"] },
      { label: "Girl", ages: "1–3 years", productIds: ["next-reindeer-cardigan", "next-blue-spot-barrel-jeans", "adidas-gazelle-indoor-pink"] },
      { label: "Boy", ages: "1–3 years", productIds: ["next-santa-moped-tee", "next-checkerboard-trousers", "adidas-gazelle-indoor-green"] },
    ],
  },
  {
    slug: "stocking-fillers",
    title: "The Stocking Filler Edit",
    searchTitle: "Baby and toddler stocking fillers under £15",
    instagram: "Stocking fillers for babies and toddlers, all under £15 🎄\n\nSixteen little things for the stocking, in two groups. For babies: a wiggly worm, rattles, a giraffe teether, a penguin handbell that can be personalised, board books and an activity cube. For toddlers: finger paints, a pull back plane, a hammer bench, stacking animals, a mini doll, a Paddington puzzle that can be personalised, a Gruffalo book set and a bath time crab.\n\nBaby pieces from £3.95 and toddler pieces from £4.50, with every piece linked on the site.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#stockingfillers #babygifts #toddlergifts #christmasgifts #ukmum",
    pins: [
      {
            "label": "The whole edit",
            "title": "Stocking fillers for babies and toddlers under £15: 16 ideas",
            "description": "Sixteen stocking fillers for babies and toddlers, every one under £15: rattles, a teether and soft books for babies, finger paints, a hammer bench and a pull back plane for toddlers. From Scandiborn, Mamas & Papas, My 1st Years and John Lewis, every piece linked at thearchedits.co.uk",
            "tags": "#stockingfillers #christmasgifts #babygifts #toddlergifts #ukmum"
      },
      {
            "label": "Baby board",
            "title": "Baby stocking fillers under £15: 8 ideas for 0 to 12 months",
            "description": "Eight stocking fillers for a baby, all under £15: a wiggly worm, a rain rattle, a flower rattle, a giraffe teether, a soft Grateful Garden book, a mini activity cube, a Peter Rabbit board book set and a personalised penguin handbell. Every piece linked at thearchedits.co.uk",
            "tags": "#stockingfillers #christmasgifts #babygifts #firstchristmas #ukmum"
      },
      {
            "label": "Toddler board",
            "title": "Toddler stocking fillers under £15: 8 ideas for 1 to 3 years",
            "description": "Eight stocking fillers for a toddler, all under £15: finger paints, a pull back plane, a hammer bench, wooden stacking animals, a mini doll, a personalised Paddington puzzle, a Gruffalo book set and a bath time crab. Every piece linked at thearchedits.co.uk",
            "tags": "#stockingfillers #christmasgifts #toddlergifts #toddlertoys #ukmum"
      },
      {
            "label": "Single: Paddington puzzle",
            "title": "Personalised Paddington Bear wooden puzzle, a toddler stocking filler",
            "description": "A wooden Paddington Bear puzzle that can be personalised with a name, £8 from My 1st Years. One of eight toddler stocking fillers, all under £15. Every piece linked at thearchedits.co.uk",
            "tags": "#stockingfillers #christmasgifts #personalisedgifts #toddlergifts #ukmum"
      },
      {
            "label": "Single: Gruffalo books",
            "title": "The Gruffalo Little Library book set, a stocking filler for toddlers",
            "description": "The Gruffalo Little Library book set, £7 from My 1st Years. One of eight toddler stocking fillers, all under £15. Every piece linked at thearchedits.co.uk",
            "tags": "#stockingfillers #christmasgifts #gruffalo #toddlerbooks #ukmum"
      },
      {
            "label": "Single: Peter Rabbit books",
            "title": "Peter Rabbit My First Little Library, a baby stocking filler",
            "description": "The Peter Rabbit My First Little Library set of four chunky board books, £6 from My 1st Years. One of eight baby stocking fillers, all under £15. Every piece linked at thearchedits.co.uk",
            "tags": "#stockingfillers #christmasgifts #peterrabbit #babybooks #ukmum"
      },
      {
            "label": "Single: Stacking animals",
            "title": "Wooden woodland stacking animals, a toddler stocking filler",
            "description": "Le Toy Van wooden woodland stacking animals in a drawstring bag, £14.95 from Scandiborn. One of eight toddler stocking fillers, all under £15. Every piece linked at thearchedits.co.uk",
            "tags": "#stockingfillers #christmasgifts #woodentoys #toddlergifts #ukmum"
      },
      {
            "label": "Single: Finger paints",
            "title": "Little Dutch finger paints, a toddler stocking filler",
            "description": "Little Dutch finger paints in the Safari Friends design, £11.95 from Scandiborn. One of eight toddler stocking fillers, all under £15. Every piece linked at thearchedits.co.uk",
            "tags": "#stockingfillers #christmasgifts #fingerpaint #toddlergifts #ukmum"
      }
    ],
    note: "The penguin handbell and the Paddington puzzle can be personalised with a name. The bath time crab is reduced to clear at John Lewis, so it may sell out, and two Mamas & Papas pieces are on offer. Where a piece is on offer, the price shown is the offer price.",
    section: "gifts",
    season: "Christmas 2026",
    published: "2026-10-03",
    updated: "2026-10-03",
    boardImage: "/edits/stocking-fillers-26-board.png",
    moreBoards: ["/edits/stocking-fillers-26-toddler-board-2.png"],
    cardImage: "/edits/stocking-fillers-26-card.png",
    shareImage: "/edits/stocking-fillers-26-share.png",
    palette: ["#F4EFE6", "#E8C4C0", "#B9C7B0", "#B7C9D9"],
    description:
      "Sixteen stocking fillers for babies and toddlers, every one under £15: rattles, a teether and soft books for babies, finger paints, a hammer bench and a pull back plane for toddlers, with what each costs.",
    // Two Mamas & Papas pieces are on offer (book, activity cube): re-check
    // about a week after publishing. John Lewis crab is reduced to clear.
    looks: [
      {
        label: "Baby",
        ages: "0–12 months",
        kind: "shortlist",
        choose: "",
        productIds: [
          "sb-wiggly-worm-rainbow", "my1y-peter-rabbit-library", "sb-flower-rattle-fairy-garden", "sb-rain-rattle-forest-friends",
          "mp-gigi-giraffe-teether", "mp-grateful-garden-book", "mp-mini-activity-cube", "my1y-penguin-handbell",
        ],
      },
      {
        label: "Toddler",
        ages: "1–3 years",
        kind: "shortlist",
        choose: "",
        productIds: [
          "sb-pull-back-plane", "my1y-paddington-puzzle", "sb-finger-paints-safari", "sb-mini-doll-rosa",
          "my1y-gruffalo-library", "sb-woodland-stacking-animals", "sb-hammer-bench-forest-friends", "jl-bath-time-crab",
        ],
      },
    ],
  },
  {
    slug: "autumn-winter-little-ones",
    title: "Autumn Edit: Little Ones",
    searchTitle: "Autumn and winter baby and toddler outfits",
    instagram: "Autumn and winter outfits for little ones 🍂\n\nFour cosy looks for babies and toddlers, with stripes, hearts and teddy fleece running all the way through. Baby girl £85.25, baby boy £57.75, toddler girl £74.99 and toddler boy £66.75, with every piece linked and priced up on the site.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#autumnoutfits #babyoutfits #toddleroutfits #winteroutfits #ukmum",
    section: "outfits",
    season: "Autumn 2026",
    published: "2026-10-02",
    updated: "2026-10-02",
    boardImage: "/edits/autumn-winter-little-ones-26-board.png",
    palette: ["#7A3B43", "#E8D8CC", "#B9B8A0", "#C9A87A"],
    description:
      "Cosy autumn and winter outfits for babies and toddlers, with stripes, hearts and teddy fleece running through all four. Every piece linked and the whole outfit priced up.",
    // Five pieces are on sale or offer (embroidered and hooded jackets, booties,
    // sweatshirt, Next trainers): re-check before relying on the totals.
    looks: [
      { label: "Baby Girl", ages: "3–12 months", productIds: ["mp-picot-bodysuit-cream", "mp-heart-dungarees", "mp-embroidered-borg-jacket", "mp-scallop-pram-shoes"] },
      { label: "Baby Boy", ages: "0–12 months", productIds: ["mp-stripe-dungaree-set", "mp-hooded-borg-jacket", "mp-borg-moccasin-booties"] },
      { label: "Toddler Girl", ages: "1–3 years", productIds: ["mp-picot-bodysuit-cream", "mp-red-gingham-jacket", "mp-heart-jeans", "hm-bow-mary-janes-red"] },
      { label: "Toddler Boy", ages: "12–24 months", productIds: ["mp-borg-gilet", "mp-imagine-sweatshirt", "mp-clay-cream-stripe-trouser", "next-khaki-suede-trainers"] },
    ],
  },
  {
    slug: "little-christmas-presents",
    title: "The Little Christmas Present Edit",
    searchTitle: "Baby and toddler Christmas gifts under £40",
    instagram: "The little Christmas present edit 🎄\n\nSeven presents for babies and toddlers, every one under £40: a wooden guitar, an activity cube, colourful building blocks, a cuddle doll, a stripy tent, a music set and a soft toy gift box.\n\nNobody needs all seven, so pick one. Four are reduced at the moment, so I've shown the sale price next to the original. Prices start from £24.95, and prices and stock can change quickly, so check the site before you buy.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#christmasgifts #toddlergifts #babygifts #stockingfillers #ukmum",
    pins: [
      {
            "label": "The whole edit",
            "title": "Christmas gifts under £40 for babies and toddlers: 7 ideas",
            "description": "Seven Christmas presents for babies and toddlers, all under £40: a wooden guitar, activity cube, building blocks, cuddle doll, tent, music set and a soft toy gift box. Pick one. From Scandiborn and Mamas & Papas, every piece linked at thearchedits.co.uk",
            "tags": "#christmasgifts #toddlergifts #babygifts #stockingfillers #ukmum"
      },
      {
      "label": "Stripy tent",
      "title": "Stripy play tent: a cosy Christmas gift for toddlers, £32.95",
      "description": "The Kids Concept play tent in stripe light blue, from Scandiborn at £32.95. One of seven Christmas gift ideas for babies and toddlers, all under £40. Every piece linked at thearchedits.co.uk",
      "tags": "#playtent #toddlergifts #christmasgifts #kidsroom #ukmum"
      }
    ],
    note: "The building blocks are on pre-order at Mamas & Papas, with delivery from 28 October, so they will arrive in good time for Christmas.",
    pieceNotes: {
      "sb-noahs-ark": "My little boy has had this since his first birthday. He has just turned three and still loves playing with it.",
    },
    section: "gifts",
    season: "Christmas 2026",
    plannedFor: "Early October, alongside The Big Christmas Present Edit",
    published: "2026-09-30",
    updated: "2026-12-10",
    boardImage: "/edits/little-christmas-presents-26-board.png",
    palette: ["#F4EFE6", "#E8C4C0", "#B9C7B0", "#B7C9D9"],
    description:
      "Seven Christmas gifts for a baby or toddler, every one under £40: a wooden guitar, building blocks, a cuddle doll, a tent and more. Pick one, with what each costs.",
    looks: [
      {
        label: "Baby & Toddler",
        kind: "shortlist",
        // Hidden on 10 Dec 2026, still in data/products.ts: "sb-noahs-ark" (its Scandiborn link goes to a
        // 404 and it is gone from their search) and "sb-baby-doll-rosa" (out of stock, "expected soon"),
        // replaced here by "sb-cuddle-doll-rosa". The Bigjigs Noah's ark (52.95) is over the edit's 40
        // pound limit, so it is not used. Put the hidden pieces back here if they return.
        productIds: [
          "sb-little-dutch-guitar", "sb-activity-cube-fairy-garden", "mp-le-toy-van-blocks",
          "sb-cuddle-doll-rosa", "sb-kids-concept-tent", "sb-music-set-green", "mp-babyplay-gift-box",
        ],
      },
    ],
  },
  {
    slug: "big-christmas-presents",
    title: "The Big Christmas Present Edit",
    searchTitle: "Big Christmas presents for babies and toddlers",
    instagram: "The big present edit 🎄\n\nEight ideas for the one big present, all under £150: a wooden dolls' house, a play kitchen, a checked rocking horse, a pink trike, a workbench, an activity centre, a balance bike and a Toniebox.\n\nNobody needs all eight, so pick one. Prices start from £63.99, with every piece linked on the site.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#christmasgifts #toddlergifts #babygifts #christmaspresents #ukmum",
    pins: [
      {
            "label": "The whole edit",
            "title": "Big Christmas presents for babies and toddlers, all under £150",
            "description": "The one big present, sorted. A wooden dolls' house, play kitchen, checked rocking horse, trike, balance bike, activity centre and a Toniebox, all under £150 and all linked, from Scandiborn, Mamas & Papas and Argos. Prices from £63.99. Every piece linked at thearchedits.co.uk",
            "tags": "#christmasgifts #toddlergifts #babygifts #christmaspresents #ukmum"
      },
      {
      "label": "Rocking horse",
      "title": "Checked rocking horse: a big Christmas present for a toddler, £109.95",
      "description": "The Kids Concept Miro rocking horse, a navy and cream checked horse on a wooden rocker, from Scandiborn at £109.95. One of eight big present ideas for babies and toddlers, all under £150. Every piece linked at thearchedits.co.uk",
      "tags": "#rockinghorse #toddlergifts #christmasgifts #christmaspresents #ukmum"
      },
      {
      "label": "Play kitchen",
      "title": "Wooden play kitchen in mint: a big Christmas present, £134.95",
      "description": "The Little Dutch wooden play kitchen in mint, from Scandiborn at £134.95. One of eight big present ideas for babies and toddlers, all under £150. Every piece linked at thearchedits.co.uk",
      "tags": "#playkitchen #toddlergifts #christmasgifts #woodentoys #ukmum"
      },
      {
      "label": "Dolls' house",
      "title": "Wooden dolls' house: a big Christmas present for little ones, £149.95",
      "description": "The Le Toy Van Bay Tree dolls' house, from Scandiborn at £149.95. One of eight big present ideas for babies and toddlers, all under £150. Every piece linked at thearchedits.co.uk",
      "tags": "#dollshouse #toddlergifts #christmasgifts #woodentoys #ukmum"
      }
    ],
    note: "The workbench is out of stock at Scandiborn at the moment, but it says it is expected soon. If you click through, you can sign up on the page to be told the moment it is back in stock.",
    section: "gifts",
    season: "Christmas 2026",
    plannedFor: "Mid October, so it is found before the Christmas rush",
    boardImage: "/edits/big-christmas-presents-26-board.png",
    published: "2026-09-29",
    updated: "2026-09-29",
    palette: ["#F4EFE6", "#B9C7B0", "#D9A79A", "#C9B48F"],
    description:
      "The one big Christmas gift, for a baby or toddler. Eight presents to choose from, all under £150: a dolls' house, a play kitchen, a rocking horse, a trike and more. Pick one, with what each costs.",
    // A shortlist: nobody buys all eight, so the page shows a price range
    // rather than a total. The dolls' house is 5p under the £150 badge and
    // the activity centre is 1p under £140, so re-check every price the
    // day before publishing. The tool bench was out of stock on 29 Sept.
    looks: [
      {
        label: "Baby & Toddler",
        kind: "shortlist",
        productIds: [
          "sb-little-dutch-trike-pink",
          "sb-le-toy-van-bay-tree",
          "mp-tiny-love-activity-centre",
          "sb-rocking-horse-miro",
          "sb-little-dutch-play-kitchen",
          "sb-kids-concept-tool-bench",
          "argos-toniebox2-grey",
          "mp-globber-go-bike-sage",
        ],
      },
    ],
  },
  {
    slug: "halloween-costumes",
    title: "The Spooky Edit",
    searchTitle: "Halloween costumes for babies and kids",
    section: "outfits",
    season: "Autumn 2026",
    plannedFor: "Halloween, 31 October",
    published: "2026-09-28",
    updated: "2026-09-28",
    palette: ["#1F1B1D", "#F4EFE6", "#8E2F3A", "#B9D98A"],
    boardImage: "/edits/halloween-costumes-26-board.png",
    description:
      "Halloween costumes you would actually want them in: a little ghost, a bat in a tutu, and the characters everyone is asking for this year. Choose one for each of them, with what it comes to.",
    pins: [
      {
            "label": "Baby",
            "title": "Baby Halloween costumes: ghost, bat or caterpillar, from £12",
            "description": "Baby Halloween costumes for 0 to 4 years. Pick one: a ghost bodysuit with tights from M&S (£12), a bat with a tutu from H&M (£12.99) or a caterpillar from H&M (£17.99). Every piece linked at thearchedits.co.uk",
            "tags": "#babyhalloween #babyhalloweencostume #firsthalloween #halloweencostume #ukmum"
      },
      {
            "label": "Girls",
            "title": "Girls' Halloween costumes: clown or KPop Demon Hunters, from £24.98",
            "description": "Pick one: a striped clown dress with a starry tulle skirt and the matching party hat Alice band (£24.98 for the lot), or the KPop Demon Hunters costume with the purple braid hair claw (£27.98). All from H&M, ages 3 to 10. Every piece linked at thearchedits.co.uk",
            "tags": "#girlshalloweencostume #kpopdemonhunters #clowncostume #halloweencostume #ukmum"
      },
      {
            "label": "Boys",
            "title": "Boys' Halloween costumes: dragon or astronaut, from £17.99",
            "description": "Pick one: the How to Train Your Dragon costume (£17.99) or an astronaut suit (£19.99), both from H&M. Ages 3 to 10. Every piece linked at thearchedits.co.uk",
            "tags": "#boyshalloweencostume #howtotrainyourdragon #astronautcostume #halloweencostume #ukmum"
      }
    ],
    instagram: "Halloween costumes you'd actually want them in 🦇\n\nI've gone for the sweet kind this year rather than full-on fancy dress. For the babies there's a little ghost bodysuit with tights included, a bat with a tutu, or a caterpillar with its antennae hat.\n\nFor the girls, a striped clown with a starry tulle skirt, or the KPop Demon Hunters costume everyone's asking for, purple plait and all. For the boys, How to Train Your Dragon or an astronaut.\n\nPick one for each of them. Baby costumes from £12, girls from £24.98 and boys from £17.99, with every piece linked on the site.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#halloweencostume #kidshalloween #babyhalloween #halloweenkids #ukmum",
    looks: [
      { label: "Baby", ages: "0–4 years", kind: "shortlist", productIds: ["ms-ghost-bodysuit-tights", "hm-bat-costume", "hm-caterpillar-costume"] },
      { label: "Girls: the clown", ages: "3–10 years", noun: "costume", productIds: ["hm-clown-costume", "hm-clown-alice-band"] },
      { label: "Girls: KPop Demon Hunters", ages: "4–10 years", noun: "costume", productIds: ["hm-kpop-demon-hunters-costume", "hm-kpop-braid-hair-claw"] },
      { label: "Boys", ages: "3–10 years", kind: "shortlist", productIds: ["hm-dragon-costume", "hm-astronaut-costume"] },
    ],
  },
  {
    slug: "the-nursery-edit",
    title: "The Nursery Edit",
    section: "nursery",
    season: "Autumn 2026",
    plannedFor: "Any time — no date attached",
    draft: true,
    palette: ["#D9CDBB", "#E8E0D2", "#A89684", "#6B5A47"],
    description:
      "A whole nursery, priced up. The cot, the mattress, the changing unit, the chair, and what the lot actually comes to — because everyone tells you what to buy and nobody tells you what it costs.",
    // The site's format applied to something far bigger than an outfit. Three
    // complete nurseries at three budgets rather than a list of nice things,
    // so the totals do the same work here that they do everywhere else.
    //
    // Labels and tier count are Gemma's to set once she has seen what Mamas &
    // Papas, Tutti Bambini and Momcozy actually carry. The noun field is what
    // prints above each total, so these say "The whole nursery" rather than
    // "The whole outfit".
    looks: [
      { label: "The basics", noun: "nursery", productIds: [] },
      { label: "The middle", noun: "nursery", productIds: [] },
      { label: "The dream one", noun: "nursery", productIds: [] },
    ],
  },
  {
    slug: "after-dark",
    title: "After Dark",
    searchTitle: "Bonfire night outfits for babies and kids",
    section: "outfits",
    season: "Autumn 2026",
    published: "2026-09-23",
    updated: "2026-09-23",
    plannedFor: "Bonfire night, 5 November",
    palette: ["#8A9A7B", "#E8E0D2", "#5C6B54", "#A89684"],
    boardImage: "/edits/after-dark-26-board.png",
    description:
      "Warm, cosy layers for standing outside in the dark watching fireworks. Four outfits, every piece linked, and the shops sell several of them as sets so there is less to click than there is to see.",
    // Ages follow the narrowest piece in each look, not the widest. The H&M
    // knit sets stop at 6-9 months while the pramsuits run to two years, and
    // quoting the wider range would send someone to a page where half the
    // outfit cannot be bought in their size.
    looks: [
      { label: "Baby Girl", ages: "0–9 months", productIds: ["ms-floral-cord-pramsuit", "hm-knit-set-green-floral"] },
      { label: "Baby Boy", ages: "0–9 months", productIds: ["mp-colour-block-pramsuit", "hm-knit-set-striped", "next-suede-pull-on-boots"] },
      { label: "Girls", ages: "3–7 years", productIds: ["next-waterproof-fur-lined-coat", "next-cream-spot-set", "hm-chunky-chelsea-beige"] },
      { label: "Boys", ages: "4–9 years", productIds: ["hm-teddy-jacket-navy-block", "hm-urban-kit-hoodie", "hm-brushed-cargo-joggers", "mm-levis-dereck-trainers"] },
    ],
  },
  {
    slug: "the-knitwear-edit",
    title: "Knit Picks",
    searchTitle: "Autumn knitwear outfits for babies and kids",
    season: "Autumn 2026",
    published: "2026-09-21",
    updated: "2026-09-21",
    plannedFor: "Any time — no date attached",
    palette: ["#6B4A38", "#E8D8CC", "#C9B7A4", "#F0E6D8"],
    boardImage: "/edits/the-knitwear-edit-26-board-v2.png",
    description:
      "One knitted piece per look, dressed around with what you would actually put on top — because nobody wears head to toe knitwear. Four outfits, every piece linked, and the shops sell most of them as sets so there is less to click than there is to see.",
    // Several of these links cover more than one garment: both M&S knitted
    // outfits include their booties, and the H&M set is the top and the skirt
    // together. Ten pieces on the board, eight links to buy them.
    looks: [
      { label: "Baby Boy", ages: "0–12 months", productIds: ["ms-knit-3piece-brown", "ms-borg-jacket-mushroom"] },
      { label: "Baby Girl", ages: "0–12 months", productIds: ["ms-knit-2piece-pink", "ms-borg-jacket-cream"] },
      { label: "Girls", ages: "18 months–10 years", productIds: ["hm-rib-knit-set-brown", "next-western-boots-mink", "ms-ivory-bow"] },
      { label: "Boys", ages: "3 months–7 years", productIds: ["next-checkerboard-jumper", "next-cord-barrel-trousers", "next-chelsea-boots-brown"] },
    ],
  },
  {
    slug: "autumn-edit",
    title: "The Autumn Edit '26",
    season: "Autumn 2026",
    plannedFor: "Empty — needs real pieces before it can be built",
    draft: true,
    palette: ["#B7A695", "#8FA383", "#F7F1E3", "#4A372A"], // taupe, sage, cream, chocolate
    description:
      "Where it all starts — full autumn outfits in taupe, sage and chocolate, built from the shops most of us already use.",
    // Optional: design a board in Canva from public/edits/board-template.png,
    // export it as PNG into public/edits/, then point this at it, e.g.:
    // boardImage: "/edits/autumn-edit-26-board.png",
    note:
      "This is the first edit I've put together, and I kept coming back to the same three colours all autumn. Nothing here is complicated, which is rather the point.",
    looks: [
      { label: "Baby", ages: "0–18 months", productIds: [] },
      { label: "Girls", ages: "2–7 years", productIds: [] },
      { label: "Boys", ages: "2–7 years", productIds: [] },
    ],
  },

  // ---------------------------------------------------------------------------
  // HALLOWEEN — the shops are already full of it and people are already buying.
  // Two edits rather than one, because "spooky" for a seven-year-old and
  // "spooky" for a baby are completely different things.
  // ---------------------------------------------------------------------------

  {
    slug: "halloween-at-next",
    title: "Halloween at Next",
    searchTitle: "Halloween clothes from Next for babies and kids",
    season: "Autumn 2026",
    published: "2026-09-09",
    updated: "2026-09-09",
    plannedFor: "Now — the stock is already in shops",
    boardImage: "/edits/halloween-at-next-26-board-v2.png",
    palette: ["#C4622E", "#2E2A26", "#F1E9D8", "#6B4A5A"],
    description:
      "Halloween that isn't a costume — pumpkin tones and a bit of black, in pieces that carry on being worn right through November. Every piece is from Next, so it's one delivery and one returns slip rather than three.",
    note:
      "I started dressing mine in Halloween bits in early September, which tells you everything about how long the season really is now.",
    looks: [
      { label: "Baby", ages: "0–18 months", productIds: ["next-pumpkin-sleepsuit", "next-pumpkin-cardigan", "next-pumpkin-booties"] },
      { label: "Girls", ages: "2–7 years", productIds: ["koko-pumpkin-sweatshirt", "next-pumpkin-pie-cardigan", "next-spot-barrel-jeans", "next-white-hightops"] },
      { label: "Boys", ages: "3–7 years", productIds: ["next-ghost-tshirt", "next-black-cargos", "next-ecru-fleece", "next-black-trainers"] },
    ],
  },

  {
    slug: "little-pumpkins",
    title: "The Little Pumpkin",
    searchTitle: "Pumpkin print clothes for babies and kids",
    season: "Autumn 2026",
    published: "2026-09-10",
    updated: "2026-09-10",
    plannedFor: "Now — alongside the Halloween edit",
    boardImage: "/edits/little-pumpkins-26-board.png",
    palette: ["#C0703F", "#2F4A42", "#F1E9D8", "#B4835A"], // rust, forest cord, cream, tan
    description:
      "Pumpkins, but the loud ones. Bold prints rather than sweet little motifs, so it works for a six-year-old boy as well as it does for a baby. Everyday clothes with a pumpkin on, not a costume.",
    note:
      "One pumpkin piece per outfit and keep everything else plain — that's the whole trick. Two prints in one outfit and it stops being clothes and starts being fancy dress.",
    looks: [
      { label: "Baby", ages: "0–3 years", productIds: ["ms-pumpkin-sweat-set", "ms-borg-jacket-ears", "ms-borg-pram-boots"] },
      { label: "Girls", ages: "2–7 years", productIds: ["george-pumpkin-picker-knit", "hm-cord-skirt", "hm-overlock-socks", "ms-suede-ankle-boots"] },
      { label: "Boys", ages: "3–7 years", productIds: ["matalan-skating-pumpkin-sweat", "tu-checkerboard-beanie", "next-black-wide-jeans", "next-neutral-trainers"] },
    ],
  },

  {
    slug: "baby-halloween",
    title: "Little Boo",
    searchTitle: "Baby's first Halloween outfits",
    season: "Autumn 2026",
    published: "2026-09-12",
    updated: "2026-09-12",
    plannedFor: "Now — the third and last of the Halloween run",
    boardImage: "/edits/baby-halloween-26-board.png",
    palette: ["#D4854E", "#F1E9D8", "#3A342F", "#A8907A"], // soft pumpkin, cream, near-black, oat
    description:
      "Halloween for babies, split by age rather than by boy and girl — because what fits a newborn doesn't fit a crawler, and baby clothes are neutral anyway. Nothing scratchy, nothing that has to come off for a nap.",
    note:
      "I've loved the Halloween clothes this year — so much that one board turned into three. This one's all baby, because that's the section I'm in every week anyway.",
    // Baby only, three ages. Baby is the strongest category on the site —
    // they outgrow everything, other people buy the presents, and nobody
    // agonises over £9 — so it earns a board of its own rather than one
    // outfit on a board shared with older children.
    looks: [
      { label: "Newborn", ages: "0–6 months", productIds: ["next-neutral-halloween-sleepsuit", "next-pumpkin-slip-on-shoes"] },
      { label: "Baby", ages: "6–12 months", productIds: ["next-blue-pumpkin-set", "next-neutral-baby-trainers"] },
      { label: "Toddler", ages: "12–18 months", productIds: ["ms-halloween-pumpkin-sweatshirt", "ms-cord-trousers", "ms-first-walker-trainers"] },
    ],
  },

  // ---------------------------------------------------------------------------
  // THE REST OF THE RUN — two more dated, then the evergreen angles.
  // ---------------------------------------------------------------------------

  {
    slug: "puddles-and-wellies",
    title: "The 'Muddy Puddles' Edit",
    searchTitle: "Puddlesuits and wellies for babies and kids",
    season: "Autumn 2026",
    published: "2026-09-16",
    updated: "2026-09-16",
    plannedFor: "October half term",
    boardImage: "/edits/puddles-and-wellies-26-board.png",
    palette: ["#5B7B7A", "#C96849", "#E7E1CE", "#3F3A33"],
    description:
      "Half term, and the weather has made its decision. A puddlesuit and a pair of wellies each — which is the whole outfit for a day like that, and nothing else needs thinking about.",
    looks: [
      { label: "Baby", ages: "3 months–7 years", productIds: ["next-neutral-puddlesuit", "next-lion-ankle-wellies"] },
      { label: "Girls", ages: "3 months–7 years", productIds: ["next-sage-puddlesuit", "mw-colour-changing-wellies"] },
      { label: "Boys", ages: "3 months–7 years", productIds: ["next-cool-vibes-puddlesuit", "debenhams-shaun-wellies"] },
    ],
  },


  {
    slug: "under-forty",
    title: "Everything Under £40",
    season: "Autumn 2026",
    plannedFor: "Any time — no date attached",
    draft: true,
    palette: ["#C96849", "#E6DCCB", "#8FA383", "#4A372A"],
    description:
      "Four complete outfits, head to toe, none of them over £40. Considered doesn't have to mean expensive — and because every look here is totalled up, you can see that rather than take my word for it.",
    looks: [
      { label: "Baby", ages: "0–18 months", productIds: [] },
      { label: "Girls", ages: "2–7 years", productIds: [] },
      { label: "Boys", ages: "2–7 years", productIds: [] },
    ],
  },

  {
    slug: "pramsuits",
    title: "Wrapped Up",
    searchTitle: "Winter pramsuits for baby girls and boys",
    season: "Autumn 2026",
    published: "2026-09-17",
    updated: "2026-12-24",
    plannedFor: "October onwards — pramsuits sell from the first cold week",
    boardImage: "/edits/pramsuits-26-board.png",
    palette: ["#D9CDBB", "#7E93A3", "#F1E9D8", "#3A342F"], // oat, winter blue, cream, charcoal
    description:
      "Pramsuits for babies — three to choose from in each of girls, boys and unisex, at three different prices, with what each one costs. This is the buy everyone leaves until the first properly cold morning.",
    // A shortlist edit, like Get Cosy. Split by colour rather than by age:
    // most pramsuits span 0-24 months anyway, so three age bands would have
    // been the same cream suit three times over, and "unisex" is its own
    // search — for a gift, or before anyone knows.
    looks: [
      { label: "Baby Girl", ages: "0–24 months", kind: "shortlist", productIds: ["george-pink-borg-snowsuit", "hm-padded-pramsuit-cherries", "next-checkerboard-allinone"] },
      { label: "Baby Boy", ages: "0–24 months", kind: "shortlist", productIds: ["hm-padded-jersey-pramsuit", "next-blue-stripe-pramsuit", "ms-borg-double-zip-pramsuit"] },
      { label: "Unisex", ages: "0–24 months", kind: "shortlist", productIds: ["hm-pile-pramsuit-ears", "next-little-one-pramsuit", "mp-faux-fur-pramsuit"] },
    ],
  },

  {
    slug: "first-coats",
    title: "Get Cosy",
    searchTitle: "Baby and kids' winter coats at three prices",
    season: "Autumn 2026",
    published: "2026-09-12",
    updated: "2026-09-12",
    plannedFor: "Any time — no date attached",
    boardImage: "/edits/first-coats-26-board.png",
    palette: ["#5B7B7A", "#C96849", "#E7E1CE", "#2E2A26"],
    description:
      "The coat sets the tone of everything underneath it from now until March, and it's the one thing worth taking a minute over. Three to choose from for each of them, at three different prices, with what each one actually costs.",
    // The first shortlist edit rather than an outfit one: three coats are
    // alternatives, not a set, so the page gives a range instead of a total.
    // Same format works later for wellies, school shoes, party dresses.
    looks: [
      { label: "Baby", ages: "0–2 years", kind: "shortlist", productIds: ["matalan-cream-bear-coat", "next-blue-stripe-fleece", "next-brown-spot-borg-jacket"] },
      { label: "Girls", ages: "0–8 years", kind: "shortlist", productIds: ["ms-borg-colourblock-jacket", "next-red-gingham-coat", "ms-gingham-puffer-coat"] },
      { label: "Boys", ages: "1–8 years", kind: "shortlist", productIds: ["matalan-cutsew-padded-coat", "next-colourblock-fleece", "zara-checkerboard-jacket"] },
    ],
  },

  {
    slug: "the-newborn-edit",
    title: "The Newborn Edit",
    season: "Autumn 2026",
    plannedFor: "Any time — no date attached",
    draft: true,
    palette: ["#E8DDD3", "#CFD8D3", "#F7F1E3", "#A88C7D"],
    description:
      "The first few months, when nothing needs to be smart and everything needs to be soft. Gentle colours and simple shapes, in the sizes that actually get worn.",
    // The one board that isn't four outfits, on purpose: "Girls" and "Boys"
    // mean four-to-eight-year-olds, and a newborn edit with a seven-year-old's
    // outfit in it doesn't hold together. Everywhere else keeps all four.
    looks: [
      { label: "Baby", ages: "Newborn–6 months", productIds: [] },
    ],
  },

  {
    slug: "to-infinity-and-beyond",
    title: "To Infinity and Beyond",
    season: "Autumn 2026",
    plannedFor: "Any time — the first of the character edits",
    draft: true,
    palette: ["#79A8C9", "#F1E9D8", "#C4452F", "#E3B23C"], // cloud blue, cloud white, Woody red, Buzz yellow
    description:
      "Toy Story, worn as clothes rather than costume. Cloud blue, Woody's red and a bit of yellow — character pieces mixed with plain ones, so the whole outfit still works on a Tuesday.",
    note:
      "Toy Story seems to be the one every child finds sooner or later. The trick is one character piece per outfit and plain everything else — otherwise it starts to look like a dressing-up box.",
    looks: [
      { label: "Baby", ages: "0–18 months", productIds: [] },
      { label: "Girls", ages: "2–7 years", productIds: [] },
      { label: "Boys", ages: "2–7 years", productIds: [] },
    ],
  },

  {
    slug: "girl-power",
    title: "Girl Power",
    searchTitle: "90s girl group outfits for little girls",
    instagram: "Girl power, but make it everyday clothes 💛\n\nFive looks, one for each of the group: Sporty in three stripes, Scary in leopard print, Baby in soft pastels, Ginger in red and union jack, and Posh in black and sleek. Nothing dressing-up-box about any of it, just nineties energy you'd actually put them in.\n\nEvery piece is linked and priced up on the site.\n\nStyled by me in Cumbria 🌈\nLink in bio to shop\n\n#girlpower #90sfashion #kidsfashion #girlsoutfits #ukmum",
    season: "Autumn 2026",
    published: "2026-09-13",
    updated: "2026-09-13",
    plannedFor: "While the reunion talk is live — same window as The 'R Kid' Edit",
    boardImage: "/edits/girl-power-26-board.png",
    palette: ["#C8102E", "#1A1A1A", "#E7A9BE", "#C9A227"], // union red, black, baby pink, gold
    description:
      "Five looks, one each: sporty, scary, baby, ginger and posh. Nineties girl group energy worn as actual clothes — a tracksuit, a leopard print, a pastel knit, a red dress, something black and sleek. Nothing dressing-up-box about any of it.",
    // `note` deliberately left off — Gemma writes those.
    //
    // Five looks rather than three, which is the one edit that justifies a new
    // board layout: you cannot do this with four. Girls-only, which balances
    // the boys-only Hot Wheels edit, and Baby is a real baby rather than a
    // fifth older girl.
    //
    // GEMMA'S DIRECTION, 11 Sep — one anchor piece each, everything else plain:
    //   Sporty  three stripes, a tracksuit. MandM Direct is where adidas is
    //           cheapest, and it is on Awin.
    //   Scary   leopard print
    //   Baby    pastel, soft, nothing loud
    //   Ginger  union jack
    //   Posh    a co-ord, black and sleek
    looks: [
      { label: "Scary", ages: "2–8 years", productIds: ["hm-flounce-cardigan-red", "hm-leopard-denim-dress", "hm-ribbed-cotton-top-white", "schuh-spezial-burgundy"] },
      { label: "Baby", ages: "0–2 years", productIds: ["next-ecru-peplum-tshirt", "zara-striped-culotte-jeans", "hm-quilted-jacket-mole", "hm-ballet-pumps-pink"] },
      { label: "Ginger", ages: "2–8 years", productIds: ["ms-bow-top-ivory", "tu-denim-pleat-skirt", "tu-red-frill-cardigan", "next-ri-patent-maryjane"] },
      { label: "Posh", ages: "2–8 years", productIds: ["george-black-heart-pinafore", "zara-peter-pan-tshirt", "next-black-button-cardigan", "next-black-velvet-maryjane"] },
      { label: "Sporty", ages: "2–8 years", productIds: ["adidas-denim-set", "adidas-liberty-spezial"] },
    ],
  },
  {
    slug: "the-britpop-edit",
    title: "The 'R Kid' Edit",
    tiktok: "Britpop, sized down 🎸\n\nParkas, three stripes and proper adidas trainers. The Manchester look that never really went away, and it works just as well on a girl as a boy.\n\nBaby £101 · Girls £92.99 · Boys £158, every piece linked and priced up.\n\nStyled by me in Cumbria 🌈 Link in bio\n\n#britpop #kidsfashion #kidsstyle #adidaskids #ukmum",
    tiktokHook: "What the whole outfit actually costs 👀",
    searchTitle: "Britpop outfits for kids: parkas and adidas",
    season: "Autumn 2026",
    published: "2026-09-12",
    updated: "2026-09-12",
    plannedFor: "While the tour talk is still going — it dates the moment it stops",
    boardImage: "/edits/the-britpop-edit-26-board.png",
    palette: ["#4A5240", "#1C2B4A", "#F1E9D8", "#A6382C"], // parka olive, navy, cream, red
    description:
      "Britpop, sized down. Parkas, three stripes and proper adidas — the Manchester look that never really went away, and is back now two brothers are speaking again. It works just as well on a girl as a boy.",
    note:
      "There's been a fair bit of hype about a certain Manchester band coming again, so this one's for all the Britpop parents wanting to revisit the adidas — only smaller this time. Half the appeal is that it matches what their mam and dad are already wearing.",
    // Named for the sound, not the band. A band's name in the title would read
    // as though they were involved in it, and there's a clothing label called
    // Oasis besides.
    looks: [
      { label: "Baby", ages: "3 months–3 years", productIds: ["next-green-borg-parka", "tu-red-beanie", "adidas-denim-tee-set", "adidas-campus-00s-red"] },
      { label: "Girls", ages: "2–8 years", productIds: ["next-stripe-rib-tshirt", "zara-padded-jacket", "ms-denim-mom-jeans", "adidas-gazelle-indoor-maroon"] },
      { label: "Boys", ages: "2–8 years", productIds: ["next-superdry-everest-parka", "adidas-sst-tracksuit-navy", "adidas-samba-og-white"] },
    ],
  },

  {
    slug: "hot-wheels",
    title: "The Hot Wheels Edit",
    season: "Autumn 2026",
    plannedFor: "Any time — the second character edit",
    draft: true,
    palette: ["#E5401C", "#1B4F8A", "#F1E9D8", "#F2B10A"], // flame orange, racing blue, cream, yellow
    description:
      "One for the car-obsessed. Three outfits across the ages rather than one, all built the same way: a Hot Wheels piece and plain everything else, so it reads as clothes rather than merchandise.",
    note:
      "Some children want one thing and only that thing, and there's no talking them out of it. This is for them — and it still looks decent in a photograph.",
    // Boys only, and deliberately three ages rather than three genders. A single
    // outfit leaves a board mostly empty; three gives the same shape as every
    // other edit and answers "will it work for mine?" at the same time.
    looks: [
      { label: "Toddler", ages: "18 months–3 years", productIds: [] },
      { label: "Little", ages: "3–5 years", productIds: [] },
      { label: "Big", ages: "5–8 years", productIds: [] },
    ],
  },

  {
    slug: "the-varsity-edit",
    title: "The Varsity Edit",
    season: "Autumn 2026",
    plannedFor: "Any time — autumn through spring",
    draft: true,
    palette: ["#24344D", "#F1E9D8", "#A6382C", "#C08A2E"], // navy, cream, varsity red, mustard
    description:
      "Baseball jackets, rugby stripes and cord — preppy without the school uniform. It suits a girl and a boy equally, and it carries on working long after the season it was bought for.",
    note:
      "This is the one they'll actually choose off the pile. A baseball jacket over almost anything looks put together, which is the entire reason I keep buying them.",
    looks: [
      { label: "Baby", ages: "0–18 months", productIds: [] },
      { label: "Girls", ages: "2–7 years", productIds: [] },
      { label: "Boys", ages: "2–7 years", productIds: [] },
    ],
  },

  {
    slug: "sunday-best",
    title: "Sunday Best",
    season: "Autumn 2026",
    plannedFor: "Any time — no date attached",
    draft: true,
    palette: ["#7C6A82", "#F1E9D8", "#C7B9A4", "#3F3A33"],
    description:
      "For a christening, a birthday, or lunch somewhere with tablecloths. Smarter than everyday, without tipping over into fussy.",
    looks: [
      { label: "Baby", ages: "0–18 months", productIds: [] },
      { label: "Girls", ages: "2–7 years", productIds: [] },
      { label: "Boys", ages: "2–7 years", productIds: [] },
    ],
  },
];

/** Drafts are visible while developing so you can preview work in progress,
 *  and hidden everywhere in the built site. */
const showDrafts = process.env.NODE_ENV === "development";

/** What the live site renders. Use this, not `edits`, in pages. */
export const publishedEdits: Edit[] = edits.filter((e) => showDrafts || !e.draft);

/** The edit pinned as "My top pick this week": shown first on the home page and
 *  at the top of /links, ahead of newer edits. Set to "" to let the newest edit
 *  lead again. Ignored if the slug is not a published edit. */
export const pinnedEditSlug: string = "";

/** The pinned edit, if it is live. */
export const pinnedEdit: Edit | undefined = publishedEdits.find((e) => e.slug === pinnedEditSlug);

export function getEdit(slug: string) {
  return publishedEdits.find((e) => e.slug === slug);
}

/** Progress towards the ten edits needed before applying to affiliate networks. */
export const EDIT_TARGET = 10;
export const liveEditCount = edits.filter((e) => !e.draft).length;
