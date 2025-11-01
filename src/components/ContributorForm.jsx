import React, {useState} from 'react'

export default function ContributorForm(){
  const [form, setForm] = useState({title:'', price:'', category:'', story:'', image: null})

  function handleChange(e){
    const {name, value} = e.target
    setForm(s=>({...s, [name]:value}))
  }

  function handleImage(e){
    const file = e.target.files?.[0]
    if(file) setForm(s=>({...s, image: URL.createObjectURL(file)}))
  }

  function handleSubmit(e){
    e.preventDefault()
    // front-end only: print to console / show toast
    alert('Submitted (front-end prototype)')
    console.log('form', form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-2xl card-shadow">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-1 flex flex-col items-center justify-center">
          <div className="w-full h-48 border-dashed border-2 border-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
            {form.image ? (
              <img src={form.image} alt="preview" className="object-cover w-full h-full" />
            ) : (
              <div className="text-gray-400 text-center">Upload product image</div>
            )}
          </div>
          <input type="file" accept="image/*" onChange={handleImage} className="mt-3" />
        </div>

        <div className="md:col-span-2 space-y-3">
          <div>
            <label className="text-sm text-gray-600">Title</label>
            <input name="title" value={form.title} onChange={handleChange} className="w-full mt-1 p-2 border rounded-md" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-gray-600">Price</label>
              <input name="price" value={form.price} onChange={handleChange} className="w-full mt-1 p-2 border rounded-md" />
            </div>
            <div>
              <label className="text-sm text-gray-600">Category</label>
              <input name="category" value={form.category} onChange={handleChange} className="w-full mt-1 p-2 border rounded-md" />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-600">Story / Description</label>
            <textarea name="story" value={form.story} onChange={handleChange} rows={6} className="w-full mt-1 p-2 border rounded-md" />
          </div>

          <div className="flex justify-end">
            <button type="submit" className="px-4 py-2 bg-eco-500 text-white rounded-lg">Submit</button>
          </div>
        </div>
      </div>
    </form>
  )
}
