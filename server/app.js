const express = require('express')
const cors = require('cors')
const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

const products = [
  {
    id: 1,
    name: 'מחשב גיימינג אולטרה - Intel i7 & RTX 4070',
    description: 'תחנת כוח לגיימינג ועריכת וידאו כבדה. כולל מערכת קירור נוזלי ו-32GB RAM.',
    price: 7500,
    discount: 15,
    stock: 12,
    images: [{ url: 'https://via.placeholder.com/400x300?text=Gaming+PC' }],
  },
  {
    id: 2,
    name: 'מחשב פיתוח וסביבות עבודה - AMD Ryzen 9',
    description: 'מיועד למתכנתים, הרצת Docker וסביבות וירטואליות במקביל. מהיר ויציב במיוחד.',
    price: 6200,
    discount: 10,
    stock: 6,
    images: [{ url: 'https://via.placeholder.com/400x300?text=Workstation' }],
  },
  {
    id: 3,
    name: 'מחשב נייד לסטודנטים - Ultra Slim 14\'',
    description: 'קל משקל, סוללה חזקה עד 12 שעות עבודה, מעבד דור אחרון למשימות יומיומיות.',
    price: 3400,
    discount: 0,
    stock: 18,
    images: [{ url: 'https://via.placeholder.com/400x300?text=Student+Laptop' }],
  },
  {
    id: 4,
    name: 'מסך גיימינג קעור 27\' - 165Hz 2K',
    description: 'חווית משחק מושלמת עם פאנל IPS איכותי, זמן תגובה 1ms וצבעים מדויקים.',
    price: 1450,
    discount: 5,
    stock: 8,
    images: [{ url: 'https://via.placeholder.com/400x300?text=Gaming+Monitor' }],
  },
]

app.get('/api/products', (req, res) => {
  res.json({ products })
})

app.get('/', (req, res) => {
  res.json({ products })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
