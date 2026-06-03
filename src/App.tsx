import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChefHat, Clock, Users, Flame, Search, ChevronLeft } from 'lucide-react';
import { recipes } from './data';
import { Recipe } from './types';

export default function App() {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRecipes = recipes.filter(recipe => 
    recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    recipe.ingredients.some(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-stone-50 overflow-hidden font-sans">
      
      {/* Left pane: Recipe List */}
      <div 
        className={`w-full md:w-[400px] lg:w-[480px] h-screen overflow-y-auto border-r border-stone-200 bg-white shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-10 flex flex-col transition-transform duration-500 ease-in-out md:translate-x-0 absolute md:relative ${selectedRecipe ? '-translate-x-full md:translate-x-0' : 'translate-x-0'}`}
      >
        <div className="p-6 md:p-8 pt-10 border-b border-stone-100 sticky top-0 bg-white/90 backdrop-blur-md z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
              <ChefHat size={22} strokeWidth={2} />
            </div>
            <h1 className="text-2xl font-serif text-stone-900 font-bold tracking-tight">Mon Carnet</h1>
          </div>
          
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400 group-focus-within:text-amber-600 transition-colors">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder="Chercher une recette, ingrédient..."
              className="w-full pl-10 pr-4 py-3 bg-stone-50 border-transparent rounded-xl text-stone-800 placeholder-stone-400 focus:bg-white focus:border-amber-200 focus:ring-4 focus:ring-amber-500/10 transition-all outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="p-4 md:p-6 space-y-4">
          <AnimatePresence>
            {filteredRecipes.length > 0 ? (
              filteredRecipes.map((recipe, index) => (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
                  key={recipe.id}
                  onClick={() => setSelectedRecipe(recipe)}
                  className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 ${selectedRecipe?.id === recipe.id ? 'ring-2 ring-amber-500 shadow-md transform scale-[0.98]' : 'hover:shadow-lg hover:-translate-y-0.5 border border-stone-100 bg-white'}`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img 
                      src={recipe.imageUrl} 
                      alt={recipe.title} 
                      className={`w-full h-full object-cover transition-transform duration-700 ${selectedRecipe?.id === recipe.id ? 'scale-105' : 'group-hover:scale-105'}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent"></div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-xl font-serif text-white font-medium mb-2 leading-tight shadow-sm">{recipe.title}</h3>
                    <div className="flex items-center text-stone-200 text-xs font-medium gap-4">
                      <span className="flex items-center gap-1.5 backdrop-blur-md bg-stone-900/40 px-2 py-1 rounded-md">
                        <Clock size={14} className="text-amber-300" />
                        {recipe.prepTime}
                      </span>
                      <span className="flex items-center gap-1.5 backdrop-blur-md bg-stone-900/40 px-2 py-1 rounded-md">
                        <Flame size={14} className="text-orange-300" />
                        {recipe.difficulty}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="text-center py-20 text-stone-400"
              >
                <p>Aucune recette trouvée.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right pane: Recipe Detail */}
      <div 
        className={`flex-1 h-screen overflow-y-auto bg-stone-50 transition-transform duration-500 ease-in-out absolute md:relative w-full ${selectedRecipe ? 'translate-x-0' : 'translate-x-full md:translate-x-0 md:opacity-0 md:pointer-events-none'}`}
      >
        <AnimatePresence mode="wait">
          {selectedRecipe ? (
            <motion.div
              key={selectedRecipe.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="pb-24"
            >
              <div className="relative h-[45vh] lg:h-[55vh] min-h-[300px] w-full">
                <button 
                  onClick={() => setSelectedRecipe(null)}
                  className="md:hidden absolute top-6 left-6 z-20 w-10 h-10 bg-white/20 backdrop-blur-md hover:bg-white/40 transition-colors rounded-full flex items-center justify-center text-white"
                >
                  <ChevronLeft size={24} />
                </button>
                <img 
                  src={selectedRecipe.imageUrl} 
                  alt={selectedRecipe.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-stone-900/30 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-stone-50 via-transparent to-transparent"></div>
              </div>

              <div className="max-w-4xl mx-auto px-6 md:px-12 -mt-20 relative z-10">
                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-stone-200/50 mb-8 border border-stone-100">
                  <h2 className="text-3xl md:text-5xl font-serif text-stone-900 font-bold leading-tight mb-6">{selectedRecipe.title}</h2>
                  <p className="text-stone-600 text-lg leading-relaxed mb-10 max-w-2xl">{selectedRecipe.description}</p>
                  
                  <div className="flex flex-wrap gap-6 md:gap-12 py-6 border-y border-stone-100">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600">
                        <Clock size={22} />
                      </div>
                      <div>
                        <p className="text-xs text-stone-400 font-medium tracking-wider uppercase mb-0.5">Préparation</p>
                        <p className="text-stone-800 font-semibold">{selectedRecipe.prepTime}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500">
                        <Flame size={22} />
                      </div>
                      <div>
                        <p className="text-xs text-stone-400 font-medium tracking-wider uppercase mb-0.5">Cuisson</p>
                        <p className="text-stone-800 font-semibold">{selectedRecipe.cookTime}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500">
                        <Users size={22} />
                      </div>
                      <div>
                        <p className="text-xs text-stone-400 font-medium tracking-wider uppercase mb-0.5">Portions</p>
                        <p className="text-stone-800 font-semibold">{selectedRecipe.servings} pers.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16">
                  {/* Ingredients */}
                  <div className="lg:col-span-5">
                    <h3 className="text-2xl font-serif text-stone-900 font-bold mb-6 flex items-center gap-3">
                      <span className="w-8 h-px bg-amber-500"></span> Ingrédients
                    </h3>
                    <ul className="space-y-4">
                      {selectedRecipe.ingredients.map((ingredient, idx) => (
                        <li key={idx} className="flex justify-between items-baseline py-3 border-b border-stone-200/50 last:border-0 group hover:bg-white p-3 -mx-3 rounded-lg transition-colors">
                          <span className="text-stone-700 font-medium group-hover:text-amber-700 transition-colors">{ingredient.name}</span>
                          <span className="text-stone-500 text-sm font-mono bg-stone-100/50 px-2.5 py-1 rounded-md">{ingredient.amount}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Instructions */}
                  <div className="lg:col-span-7">
                    <h3 className="text-2xl font-serif text-stone-900 font-bold mb-6 flex items-center gap-3">
                      <span className="w-8 h-px bg-amber-500"></span> Préparation
                    </h3>
                    <div className="space-y-8">
                      {selectedRecipe.instructions.map((step, idx) => (
                        <div key={idx} className="flex gap-5 group">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full border-2 border-amber-200 text-amber-700 flex items-center justify-center font-serif font-bold text-sm bg-amber-50 group-hover:bg-amber-500 group-hover:text-white group-hover:border-amber-500 transition-all">
                            {idx + 1}
                          </div>
                          <p className="text-stone-700 leading-relaxed pt-1.5">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex flex-col items-center justify-center text-center p-8 hidden md:flex"
            >
              <div className="w-24 h-24 bg-stone-100 rounded-full flex items-center justify-center mb-6 text-stone-300">
                <ChefHat size={48} strokeWidth={1.5} />
              </div>
              <h2 className="text-2xl font-serif text-stone-900 font-medium mb-3">Votre cuisine vous attend</h2>
              <p className="text-stone-500 max-w-sm">Sélectionnez une recette dans le carnet pour découvrir ses secrets et commencer à cuisiner.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
