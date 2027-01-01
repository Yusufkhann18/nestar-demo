# Nestar demo

Next.js Pages Router, TypeScript va Material UI bilan ishlaydigan ko‘chmas mulk katalogi. Apollo Client e’lonlar va agentlarni Nestar NestJS serveridan oladi.

## Ishga tushirish

Node.js 24 bilan tekshirildi. Har bir loyihada bog‘liqliklarni birinchi marta o‘rnating.

Birinchi terminalda `nestar-app` papkasini oching. MongoDB ulanishi va JWT kalitini faqat backend muhitida sozlang.

```powershell
$env:PORT_API = "3007"
npm.cmd run start:dev
```

Ikkinchi terminalda `nestar-demo` papkasini oching.

```powershell
npm.cmd ci
npm.cmd run dev
```

[Saytni oching](http://localhost:3000). Bazada faol e’lonlar yoki agentlar bo‘lmasa, tegishli ro‘yxat bo‘sh chiqadi.

Backend boshqa manzilda ishlasa, frontendning `.env.local` faylida `NESTAR_API_URL=http://127.0.0.1:3007` qiymatini moslang. Manzilga `/graphql` qo‘shmang. Dev serverni qayta ishga tushiring. Production uchun manzilni `npm run build` dan oldin belgilang.

## So‘rov qanday ishlaydi

1. `pages/_app.tsx` barcha sahifalarni MUI ThemeProvider va ApolloProvider bilan o‘raydi. `libs/components/layout/Layout.tsx` umumiy menyu va footerni, bosh sahifada esa qidiruv bannerini ham chiqaradi.
2. `apollo/client.ts` brauzerdan `/graphql` ga so‘rov yuboradi. `next.config.ts` so‘rovni NestJS serveriga yo‘naltiradi. Rasmlar uchun `/uploads/` ham shu serverga yo‘naltiriladi.
3. `apollo/user/query.ts` ichida `getProperties`, `getProperty` va `getAgents` so‘rovlari bor. GraphQL’dagi `name: propertyTitle` ifodasi sarlavhani komponentga `name` nomi bilan beradi.
4. `libs/components/Search.tsx` filtrlarni URL ga yozadi. Katalog ularni NestJS’ga uzatadi. Xona soni aniq qiymatga, sana oralig‘i e’lon joylangan vaqtga tegishli.
5. `libs/saved.tsx` tanlangan e’lonlarning MongoDB ID larini brauzerning localStorage xotirasida saqlaydi. Saqlangan e’lon tafsilotlari serverdan olinadi.

Seuldagi so‘nggi beshta e’lonni olish uchun quyidagi so‘rovni GraphQL mijozida `http://localhost:3000/graphql` manziliga yuboring.

```graphql
query SeoulListings {
  getProperties(input: {
    page: 1, limit: 5, sort: "createdAt", direction: DESC,
    search: { locationList: [SEOUL] }
  }) {
    list { _id propertyTitle propertyPrice }
    metaCounter { total }
  }
}
```

## Tekshirish

Ikkala server ishlayotganida frontend papkasida `node --test tests/catalog.mjs` buyrug‘ini bajaring. Portlar o‘zgargan bo‘lsa, test terminalida `TEST_URL` va `NESTAR_API_URL` ni mos ravishda frontend va backend manzillariga sozlang. Test katalog natijalarini solishtiradi, filtrlar va agentlar so‘rovlarini tekshiradi. Ro‘yxatda e’lon bo‘lsa, uning tafsilotlarini ham tekshiradi.
