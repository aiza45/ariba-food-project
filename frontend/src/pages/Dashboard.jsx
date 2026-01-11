import React, { useState, useEffect } from 'react';
import { Plus, Search, LogOut } from 'lucide-react';
import api from '../api/axios';
import RecipeList from '../components/RecipeList';
import RecipeForm from '../components/RecipeForm';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const [recipes, setRecipes] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [currentRecipe, setCurrentRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const { logout, user } = useAuth();

    useEffect(() => {
        fetchRecipes();
    }, []);

    const fetchRecipes = async () => {
        try {
            // Get user's recipes only? Or all public? Let's do my recipes for managing
            const res = await api.get('/recipes/myrecipes');
            setRecipes(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching recipes:', err);
            setLoading(false);
        }
    };

    const handleSave = async (formData) => {
        try {
            if (currentRecipe) {
                const res = await api.put(`/recipes/${currentRecipe._id}`, formData);
                setRecipes(recipes.map(r => r._id === currentRecipe._id ? res.data : r));
            } else {
                const res = await api.post('/recipes', formData);
                setRecipes([res.data, ...recipes]);
            }
            setShowForm(false);
            setCurrentRecipe(null);
        } catch (err) {
            console.error('Error saving recipe:', err);
            alert('Failed to save recipe');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this recipe?')) {
            try {
                await api.delete(`/recipes/${id}`);
                setRecipes(recipes.filter(r => r._id !== id));
            } catch (err) {
                console.error('Error deleting recipe:', err);
            }
        }
    };

    const handleEdit = (recipe) => {
        setCurrentRecipe(recipe);
        setShowForm(true);
    };

    const filteredRecipes = recipes.filter(recipe =>
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="container">
            <header className="header" style={{ justifyContent: 'space-between' }}>
                <div>
                    <h1 style={{ marginBottom: '0.5rem' }}>Kitchen Dashboard</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Welcome back, Chef {user?.username}</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <button onClick={logout} className="btn" style={{ fontSize: '0.9rem' }}>
                        <LogOut size={18} /> Logout
                    </button>
                    <button onClick={() => { setCurrentRecipe(null); setShowForm(true); }} className="btn btn-primary">
                        <Plus size={20} /> NEW DISH
                    </button>
                </div>
            </header>

            <div style={{ position: 'relative', marginBottom: '3rem', maxWidth: '600px', marginInline: 'auto' }}>
                <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input
                    type="text"
                    placeholder="Search your collection..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ paddingLeft: '3rem', marginBottom: 0, borderRadius: '2rem', padding: '1rem 3rem' }}
                />
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '2rem' }}>Preparing ingredients...</div>
            ) : (
                <RecipeList
                    recipes={filteredRecipes}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            )}

            {showForm && (
                <RecipeForm
                    currentRecipe={currentRecipe}
                    onClose={() => { setShowForm(false); setCurrentRecipe(null); }}
                    onSave={handleSave}
                />
            )}
        </div>
    );
};

export default Dashboard;
