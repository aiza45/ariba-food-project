import React, { useState, useEffect } from 'react';
import { X, Image as ImageIcon } from 'lucide-react';

const RecipeForm = ({ currentRecipe, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        title: '',
        ingredients: '',
        instructions: '',
        imageUrl: '',
        category: 'Lunch',
        prepTime: 0,
        cookTime: 0
    });

    useEffect(() => {
        if (currentRecipe) {
            setFormData({
                title: currentRecipe.title,
                ingredients: currentRecipe.ingredients.join(', '),
                instructions: currentRecipe.instructions,
                imageUrl: currentRecipe.imageUrl || '',
                category: currentRecipe.category || 'Lunch',
                prepTime: currentRecipe.prepTime || 0,
                cookTime: currentRecipe.cookTime || 0
            });
        }
    }, [currentRecipe]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="header" style={{ marginBottom: '1.5rem', paddingBottom: '1rem' }}>
                    <h2>{currentRecipe ? 'Edit Recipe' : 'New Recipe'}</h2>
                    <button onClick={onClose} className="btn-danger" style={{ padding: '0.4rem', border: 'none' }}>
                        <X size={24} />
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                            TITLE
                        </label>
                        <input
                            type="text"
                            name="title"
                            placeholder="e.g., Kung Pao Chicken"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                            IMAGE URL
                        </label>
                        <div style={{ position: 'relative' }}>
                            <ImageIcon size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                            <input
                                type="url"
                                name="imageUrl"
                                placeholder="https://example.com/image.jpg"
                                value={formData.imageUrl}
                                onChange={handleChange}
                                style={{ paddingLeft: '2.5rem' }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                                CATEGORY
                            </label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '0.875rem',
                                    borderRadius: '0.25rem',
                                    border: '1px solid var(--border)',
                                    background: 'white'
                                }}
                            >
                                <option value="Breakfast">Breakfast</option>
                                <option value="Lunch">Lunch</option>
                                <option value="Dinner">Dinner</option>
                                <option value="Dessert">Dessert</option>
                                <option value="Snack">Snack</option>
                                <option value="Appetizer">Appetizer</option>
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                                PREP (MIN)
                            </label>
                            <input
                                type="number"
                                name="prepTime"
                                placeholder="15"
                                value={formData.prepTime}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                                COOK (MIN)
                            </label>
                            <input
                                type="number"
                                name="cookTime"
                                placeholder="30"
                                value={formData.cookTime}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                            INGREDIENTS
                        </label>
                        <textarea
                            name="ingredients"
                            placeholder="Enter ingredients separated by commas"
                            value={formData.ingredients}
                            onChange={handleChange}
                            rows="3"
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                            INSTRUCTIONS
                        </label>
                        <textarea
                            name="instructions"
                            placeholder="Step by step cooking instructions..."
                            value={formData.instructions}
                            onChange={handleChange}
                            rows="5"
                            required
                        />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                        <button type="button" onClick={onClose} className="btn" style={{ background: 'white', border: '1px solid var(--border)' }}>
                            CANCEL
                        </button>
                        <button type="submit" className="btn btn-primary">
                            {currentRecipe ? 'UPDATE RECIPE' : 'SAVE RECIPE'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RecipeForm;
