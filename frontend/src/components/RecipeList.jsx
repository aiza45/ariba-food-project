import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Edit2, ChefHat, Clock, User } from 'lucide-react';

const RecipeList = ({ recipes, onEdit, onDelete, publicView = false }) => {
    const navigate = useNavigate();

    if (!recipes.length) {
        return (
            <div style={{ textAlign: 'center', padding: '6rem', color: 'var(--text-secondary)' }}>
                <ChefHat size={64} strokeWidth={1} style={{ marginBottom: '1.5rem', opacity: 0.3 }} />
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>No recipes yet</h3>
                <p>Start your culinary collection by adding a new recipe.</p>
            </div>
        );
    }

    return (
        <div className="grid">
            {recipes.map((recipe) => (
                <div
                    key={recipe._id}
                    className="card"
                    onClick={() => navigate(`/recipes/${recipe._id}`)}
                    style={{ cursor: 'pointer' }}
                >
                    {recipe.imageUrl ? (
                        <img src={recipe.imageUrl} alt={recipe.title} className="card-image" />
                    ) : (
                        <div className="card-image" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
                            <ChefHat size={40} color="#cbd5e1" strokeWidth={1} />
                        </div>
                    )}

                    <div className="card-content">
                        <span className="tag">{recipe.category || 'Lunch'}</span>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.25rem' }}>
                            <h3 style={{ marginBottom: 0, fontSize: '1.5rem' }}>{recipe.title}</h3>
                        </div>

                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', fontStyle: 'italic', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <User size={14} /> {recipe.user ? recipe.user.username : 'Unknown Chef'}
                        </div>

                        <div className="recipe-meta" style={{ marginBottom: '1.5rem' }}>
                            <span><Clock size={16} /> {recipe.prepTime + recipe.cookTime} min</span>
                        </div>

                        <div style={{ marginBottom: '1.5rem', flex: 1 }}>
                            <p style={{
                                fontSize: '0.95rem',
                                color: 'var(--text-secondary)',
                                display: '-webkit-box',
                                WebkitLineClamp: '2',
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                                lineHeight: '1.6'
                            }}>
                                {recipe.instructions}
                            </p>
                        </div>

                        {!publicView && (
                            <div
                                style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: 'auto' }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    onClick={(e) => { e.stopPropagation(); onEdit(recipe); }}
                                    className="btn"
                                    style={{ padding: '0.4rem', background: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--border)' }}
                                    title="Edit Recipe"
                                >
                                    <Edit2 size={16} />
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); onDelete(recipe._id); }}
                                    className="btn"
                                    style={{ padding: '0.4rem', background: 'transparent', color: 'var(--danger)', border: '1px solid var(--border)' }}
                                    title="Delete Recipe"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default RecipeList;
