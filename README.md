# Nestar demo

Next.js Pages Router, TypeScript va Material UI bilan ko‘chmas mulk katalogi.

## Ishga tushirish

Node.js 24 bilan tekshirildi. Birinchi o‘rnatishda `npm ci`, keyin `npm run dev` buyrug‘ini bajaring. [Bosh sahifani oching](http://localhost:3000).

`npm run check` TypeScript xatolarini tekshiradi. `npm run build` loyiha buildini tayyorlaydi, `npm start` uni ishga tushiradi. Windows muhitida Turbopack papkalarga havola yarata olmagani uchun Webpack ishlatiladi.

## Kodni qaysi tartibda o‘rganish mumkin?

1. `pages/_app.tsx` har bir sahifani ThemeProvider bilan o‘raydi. CssBaseline brauzerning boshlang‘ich uslublarini bir xil qiladi. `pages/_document.tsx` serverda hosil bo‘lgan MUI uslublarini HTML ga joylaydi.
2. `scss/MaterialTheme/index.ts` ichidagi createTheme ranglar, shriftlar, soyalar va tugmalarni boshqaradi. Masalan, primary.main qiymatini o‘zgartirib, Search va PressIt tugmalarini solishtiring.
3. `libs/components/layout/Layout.tsx` ichidagi withLayout sahifa komponentini qabul qilib, yangi komponent qaytaradi. Bu usul HOC deyiladi. LayoutHome qidiruv bannerini ham chiqaradi. LayoutBasic faqat menyu, sahifa va footerni birlashtiradi.
4. `pages/index.tsx` bosh sahifa bo‘limlarini yig‘adi. `libs/data.ts` ichidagi demo ma’lumotlarni o‘zgartirib, kartalarni kuzating.
5. `libs/components/Search.tsx` tanlovni URL ga yozadi. `pages/property/index.tsx` useRouter orqali parametrlarni o‘qiydi. Masalan, [Seuldagi kvartiralar](/property?city=Seoul&type=Apartment) uchun ikkala shart tekshiriladi.
6. `/property/detail?id=2` ikkinchi e’lonni ochadi. Yurak tugmasi tanlangan ID ni React Context orqali yangilaydi. `libs/saved.tsx` tanlovni shu brauzerning localStorage xotirasida saqlaydi.
7. `/community` sahifasida PressIt tugmasi Hi MIT xabarini chiqaradi.
8. `pages/docs/[...slug].tsx` bir nechta yo‘l qismini qabul qiladi. `/docs/a/b/c` manzilida getServerSideProps serverda qismlarni ajratadi va sahifa `a / b / c` ni ko‘rsatadi.

E’lonlar, narxlar, agentlar va tadbirlar namuna uchun berilgan. Backend talab qilinmaydi. Logotip, uy va shahar rasmlari taqdim etilgan materiallardan, agent portretlari Unsplash’dan olingan.
