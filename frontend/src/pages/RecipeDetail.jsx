import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, Clock, Users, ChefHat, CheckCircle2 } from 'lucide-react';
import api from '../api/axios';

const RecipeDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRecipe();
    }, [id]);

    const fetchRecipe = async () => {
        try {
            const res = await api.get(`/recipes/${id}`);
            setRecipe(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching recipe:', err);
            setLoading(false);
        }
    };

    if (loading) return <div style={{ textAlign: 'center', padding: '10rem' }}>Sourcing ingredients...</div>;
    if (!recipe) return <div style={{ textAlign: 'center', padding: '10rem' }}>Recipe not found.</div>;

    const totalTime = (recipe.prepTime || 0) + (recipe.cookTime || 0);

    return (
        <div style={{ background: 'white', minHeight: '100vh' }}>
            <nav style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border)' }}>
                <button
                    onClick={() => navigate(-1)}
                    className="btn"
                    style={{ background: 'transparent', color: 'var(--text-primary)', textTransform: 'none', paddingLeft: 0 }}
                >
                    <ChevronLeft size={20} /> Back to Gallery
                </button>
            </nav>

            <div className="container" style={{ maxWidth: '1000px', padding: '4rem 2rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
                    <div>
                        <span className="tag" style={{ marginBottom: '1rem' }}>{recipe.category || 'Lunch'}</span>
                        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>{recipe.title}</h1>

                        <div style={{ display: 'flex', gap: '2rem', marginBottom: '3rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-secondary)' }}>
                                <Clock size={20} color="var(--accent)" />
                                <div>
                                    <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase' }}>Total Time</div>
                                    <div style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{totalTime} mins</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-secondary)' }}>
                                <ChefHat size={20} color="var(--secondary)" />
                                <div>
                                    <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase' }}>Chef</div>
                                    <div style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{recipe.user?.username || 'Unknown'}</div>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginBottom: '3rem' }}>
                            <h3 style={{ fontSize: '1.5rem', borderBottom: '2px solid var(--secondary-soft)', paddingBottom: '0.75rem', marginBottom: '1.5rem' }}>Ingredients</h3>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {recipe.ingredients.map((ing, index) => (
                                    <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.85rem', fontSize: '1.1rem' }}>
                                        <CheckCircle2 size={18} color="var(--secondary)" style={{ opacity: 0.5 }} />
                                        {ing}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div style={{ position: 'sticky', top: '100px' }}>
                        {recipe.imageUrl ? (
                            <img
                                src={recipe.imageUrl}
                                alt={recipe.title}
                                style={{ width: '100%', borderRadius: '1rem', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', aspectRatio: '4/5', objectFit: 'cover' }}
                            />
                        ) : (
                            <div style={{ width: '100%', aspectRatio: '4/5', background: 'var(--bg-secondary)', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <ChefHat size={80} color="var(--border)" strokeWidth={1} />
                            </div>
                        )}
                    </div>
                </div>

                <div style={{ marginTop: '4rem', maxWidth: '700px' }}>
                    <h3 style={{ fontSize: '1.5rem', borderBottom: '2px solid var(--secondary-soft)', paddingBottom: '0.75rem', marginBottom: '1.5rem' }}>Instructions</h3>
                    <div style={{
                        fontSize: '1.15rem',
                        lineHeight: '1.8',
                        color: 'var(--text-primary)',
                        whiteSpace: 'pre-wrap'
                    }}>
                        {recipe.instructions}
                    </div>
                </div>
            </div>

            <footer style={{ marginTop: '8rem', padding: '4rem 2rem', background: 'var(--bg-secondary)', textAlign: 'center' }}>
                <p style={{ color: 'var(--text-secondary)' }}>Inspired by this recipe? <Link to="/register" style={{ color: 'var(--accent)', fontWeight: '600' }}>Join us</Link> to share your own.</p>
            </footer>
        </div>
    );
};

export default RecipeDetail;
