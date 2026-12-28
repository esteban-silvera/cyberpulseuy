import { categories } from '../data/categories'

function CategoryFilter({ selectedCategory, onSelectCategory }) {
  return (
    <section
      className="relative max-w-7xl mx-auto px-4 pb-12"
      aria-label="Filtros por categoría"
    >
      <div className="flex flex-wrap justify-center gap-3 md:gap-5">

        {categories.map(category => {
          const Icon = category.icon
          const isActive = selectedCategory === category.id

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              aria-pressed={isActive}
              className="category-button"
              style={{
                '--category-color': category.color,
              }}
            >
              <Icon size={22} aria-hidden="true" />

              <span>{category.name}</span>
            </button>
          )
        })}

      </div>
    </section>
  )
}

export default CategoryFilter