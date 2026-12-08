import './SearchBar.css'

function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="search-studies">
        Buscar matéria
      </label>

      <input
        id="search-studies"
        type="text"
        placeholder="Ex: JavaScript, React..."
        value={value}
        onChange={onChange}
      />
    </div>
  )
}

export default SearchBar
