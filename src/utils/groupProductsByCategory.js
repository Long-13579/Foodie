export const groupProductsByCategory = (products) => {
  const grouped = {}

  products.forEach((product) => {
    const { categoryId, categoryName, ...productData } = product

    if (!grouped[categoryId]) {
      grouped[categoryId] = {
        categoryId,
        categoryName,
        products: [],
      }
    }

    grouped[categoryId].products.push(productData)
  })

  return Object.values(grouped)
}
