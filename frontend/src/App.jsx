import { useState, useEffect } from 'react'
import { fetchItems, createItem, updateItem, deleteItem } from './api/itemService'

function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({ name: '', description: '' })

  const loadItems = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchItems()
      setItems(data)
    } catch (err) {
      setError(err.message || 'Could not load items. Is the backend running on port 8080?')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadItems()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    setError(null)
    try {
      if (editingId) {
        await updateItem(editingId, form)
        setEditingId(null)
      } else {
        await createItem(form)
      }
      setForm({ name: '', description: '' })
      await loadItems()
    } catch (err) {
      setError(err.message || 'Operation failed')
    }
  }

  const handleEdit = (item) => {
    setEditingId(item.id)
    setForm({ name: item.name, description: item.description || '' })
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setForm({ name: '', description: '' })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item?')) return
    setError(null)
    try {
      await deleteItem(id)
      if (editingId === id) handleCancelEdit()
      await loadItems()
    } catch (err) {
      setError(err.message || 'Delete failed')
    }
  }

  return (
    <>
      <h1>CRUD Application</h1>
      <p className="subtitle">Spring Boot backend · React frontend</p>

      <div className="form-card">
        <h2>{editingId ? 'Edit Item' : 'Add New Item'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              id="name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Item name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              placeholder="Optional description"
            />
          </div>
          <div className="buttons">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update' : 'Create'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {error && <div className="error-msg">{error}</div>}

      <div className="list-card">
        <h2>Items</h2>
        {loading ? (
          <div className="loading">Loading…</div>
        ) : items.length === 0 ? (
          <div className="empty-state">No items yet. Create one above.</div>
        ) : (
          <ul className="item-list">
            {items.map((item) => (
              <li key={item.id} className="item-row">
                <div className="item-info">
                  <div className="item-name">{item.name}</div>
                  {item.description && <p className="item-desc">{item.description}</p>}
                </div>
                <div className="item-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

export default App
