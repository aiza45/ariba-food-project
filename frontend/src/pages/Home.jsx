import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Utensils, Clock, User } from 'lucide-react';
import api from '../api/axios';
import RecipeList from '../components/RecipeList';

const Home = () => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack'];

    useEffect(() => {
        fetchPublicRecipes();
    }, []);

    const fetchPublicRecipes = async () => {
        try {
            const res = await api.get('/recipes');
            setRecipes(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching recipes:', err);
            setLoading(false);
        }
    };

    const filteredRecipes = recipes.filter(recipe => {
        const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === 'All' || recipe.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div style={{ background: 'var(--bg-primary)', minHeight: '100vh' }}>
            <nav style={{
                padding: '1.5rem 2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid var(--border)',
                background: 'white',
                position: 'sticky',
                top: 0,
                zIndex: 100
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Utensils size={28} color="var(--accent)" />
                    <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                        Culinary Archive
                    </span>
                </div>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <Link to="/login" className="btn" style={{ textTransform: 'none', color: 'var(--text-primary)' }}>Login</Link>
                    <Link to="/register" className="btn btn-primary" style={{ textTransform: 'none' }}>Get Started</Link>
                </div>
            </nav>

            <section className="hero">
                <div className="container" style={{ padding: 0 }}>
                    <span className="tag" style={{ fontSize: '0.9rem', padding: '0.5rem 1.25rem' }}>Premium Recipe Collection</span>
                    <h1>Savor Every Byte.</h1>
                    <p>Discover, share, and archive extraordinary recipes from chefs around the globe. Your digital kitchen awaits.</p>

                    <div style={{ position: 'relative', maxWidth: '600px', margin: '0 auto' }}>
                        <Search size={22} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                        <input
                            type="text"
                            placeholder="Find your next favorite dish..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                paddingLeft: '3.5rem',
                                marginBottom: 0,
                                borderRadius: '3rem',
                                padding: '1.25rem 3.5rem',
                                fontSize: '1.1rem',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                                border: '1px solid var(--border)'
                            }}
                        />
                    </div>
                </div>
            </section>

            <div className="container">
                <div className="category-bar">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`category-pill ${activeCategory === cat ? 'active' : ''}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '4rem' }}>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Bringing out the flavors...</p>
                    </div>
                ) : (
                    <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2rem' }}>
                            <h2 style={{ fontSize: '2.5rem' }}>{activeCategory} Recipes</h2>
                            <p style={{ color: 'var(--text-secondary)' }}>Showing {filteredRecipes.length} results</p>
                        </div>
                        <RecipeList recipes={filteredRecipes} publicView={true} />
                    </>
                )}
            </div>

            <footer style={{
                marginTop: '6rem',
                padding: '4rem 2rem',
                background: 'var(--text-primary)',
                color: 'white',
                textAlign: 'center'
            }}>
                <h3 style={{ color: 'white', marginBottom: '1rem' }}>Culinary Archive</h3>
                <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>© 2026 Crafted with passion for the global kitchen.</p>
            </footer>
        </div>
    );
};

export default Home;
