const categoriesList = document.querySelector('#categories');
const categoryItems = categoriesList.querySelectorAll('.item');

console.log(`Number of categories: ${categoryItems.length}`);

categoryItems.forEach(item => {
  const titleEl = item.querySelector('h2');
  const elementsCount = item.querySelectorAll('li').length;

  console.log(`Category: ${titleEl.textContent}`);
  console.log(`Elements: ${elementsCount}`);
});
