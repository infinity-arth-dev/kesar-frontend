import React, { useState, useEffect } from 'react';
import { Clock, ArrowRight, Sparkles, ChefHat, ListChecks, CookingPot, Flame, Timer, Utensils } from 'lucide-react';
import { BlogPost } from '../types';
import { INITIAL_BLOG_POSTS } from '../data/seedData';
import { blogService } from '../services/blogService';
import toast from 'react-hot-toast';

interface RecipesPageProps {
  postSlug?: string;
  navigate: (path: string) => void;
}

export const RecipesPage: React.FC<RecipesPageProps> = ({ postSlug, navigate }) => {
  const [recipes, setRecipes] = useState<BlogPost[]>([]);
  const [activeRecipe, setActiveRecipe] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'ingredients' | 'instructions'>('ingredients');

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const data = await blogService.getBlogs();
        if (data.length === 0) throw new Error('API request failed');
        const recipeList = data.filter((p) => p.category === 'recipes');
        const listToUse = recipeList.length > 0 ? recipeList : data;
        setRecipes(listToUse);

        if (postSlug) {
          const found = listToUse.find((p) => p.slug === postSlug || p.id === postSlug);
          if (found) setActiveRecipe(found);
        } else {
          setActiveRecipe(null);
        }
      } catch (err) {
        toast.error("Failed to load recipes");
        const recipeList = INITIAL_BLOG_POSTS.filter((p) => p.category === 'recipes');
        const listToUse = recipeList.length > 0 ? recipeList : INITIAL_BLOG_POSTS;
        setRecipes(listToUse);

        if (postSlug) {
          const found = listToUse.find((p) => p.slug === postSlug || p.id === postSlug);
          if (found) setActiveRecipe(found);
        } else {
          setActiveRecipe(null);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [postSlug]);

  // Parse recipe content into structured sections
  const parseRecipeContent = (content: string) => {
    const sections = {
      intro: [] as string[],
      ingredients: [] as { name: string; quantity?: string }[],
      instructions: [] as string[],
      tips: [] as string[],
    };

    const lines = content.split('\n');
    let currentSection: 'intro' | 'ingredients' | 'instructions' | 'tips' = 'intro';

    lines.forEach((line) => {
      const trimmedLine = line.trim();
      if (!trimmedLine) return;

      // Detect section headers
      if (trimmedLine.toLowerCase().includes('### ingredients') || trimmedLine.toLowerCase().match(/^ingredients:?$/i)) {
        currentSection = 'ingredients';
        return;
      }
      if (trimmedLine.toLowerCase().includes('### instructions') || trimmedLine.toLowerCase().match(/^instructions?:?$/i)) {
        currentSection = 'instructions';
        return;
      }
      if (trimmedLine.startsWith('### ') || trimmedLine.toLowerCase().includes('tips:') || trimmedLine.toLowerCase().includes('notes:')) {
        currentSection = 'tips';
        return;
      }

      // Parse ingredients (bullet points with * or -)
      if (currentSection === 'ingredients' && (trimmedLine.startsWith('* ') || trimmedLine.startsWith('- '))) {
        const cleanLine = trimmedLine.replace(/^[\*\-]\s*/, '').replace(/\*\*/g, '');
        // Try to split quantity from ingredient name
        const quantityMatch = cleanLine.match(/^([\d\/\.\s\-]+(?:cup|tbsp|tsp|g|kg|ml|liter|piece|pieces|strands|pinch|handful|to taste|as needed)[s]?\s*)(.*)/i);
        if (quantityMatch) {
          sections.ingredients.push({
            quantity: quantityMatch[1].trim(),
            name: quantityMatch[2].trim()
          });
        } else {
          sections.ingredients.push({ name: cleanLine });
        }
        return;
      }

      // Parse instructions (numbered steps)
      if (currentSection === 'instructions' && trimmedLine.match(/^\d+[\.\)]\s/)) {
        const cleanLine = trimmedLine.replace(/^\d+[\.\)]\s*/, '').replace(/\*\*/g, '');
        sections.instructions.push(cleanLine);
        return;
      }

      // Parse tips section
      if (currentSection === 'tips' && (trimmedLine.startsWith('* ') || trimmedLine.startsWith('- ') || trimmedLine.length > 10)) {
        const cleanLine = trimmedLine.replace(/^[\*\-]\s*/, '').replace(/\*\*/g, '');
        sections.tips.push(cleanLine);
        return;
      }

      // Add to intro or current section
      if (trimmedLine.length > 10 && !trimmedLine.startsWith('#')) {
        if (currentSection === 'intro') {
          sections.intro.push(trimmedLine);
        } else if (currentSection === 'ingredients' && !trimmedLine.startsWith('*') && !trimmedLine.startsWith('-')) {
          sections.ingredients.push({ name: trimmedLine });
        } else if (currentSection === 'instructions' && !trimmedLine.match(/^\d+[\.\)]/)) {
          sections.instructions.push(trimmedLine);
        }
      }
    });

    return sections;
  };

  // Dedicated full page detail view when activeRecipe is set or postSlug is in URL
  if (activeRecipe) {
    const recipeSections = parseRecipeContent(activeRecipe.content);
    const currentIndex = recipes.findIndex((r) => r.id === activeRecipe.id);
    const prevRecipe = currentIndex > 0 ? recipes[currentIndex - 1] : recipes[recipes.length - 1];
    const nextRecipe = currentIndex < recipes.length - 1 ? recipes[currentIndex + 1] : recipes[0];

    return (
      <div className="bg-[#FDFBF7] min-h-screen py-6 sm:py-8 md:py-10 px-4 sm:px-6 lg:px-8 text-[#2D2A26]">
        <div className="max-w-4xl mx-auto space-y-5 sm:space-y-6 md:space-y-8">
          
          {/* Breadcrumb / Back Navigation */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-[#E6E2D9] pb-3 sm:pb-4 gap-3">
            <button
              onClick={() => {
                setActiveRecipe(null);
                navigate('/recipes');
              }}
              className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#5C1318] hover:text-[#8B1E1E] transition"
            >
              ← Back to Recipes
            </button>
            <span className="text-[10px] sm:text-xs text-[#8C857B]">
              Maa Kesar Royal Kitchen
            </span>
          </div>

          {/* Recipe Title & Meta Header */}
          <div className="space-y-2 sm:space-y-3 md:space-y-4">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#5C1318] bg-[#FFF5F0] border border-[#FFD0B8] px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full inline-block">
              <ChefHat className="w-3 h-3 sm:w-3.5 sm:h-3.5 inline-block mr-1.5 text-[#FF6000]" />
              Authentic Recipe
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#5C1318] leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
              {activeRecipe.title}
            </h1>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-xs md:text-sm text-[#7A756D] pt-1">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FF6000]" />
                {activeRecipe.readTime || '10 min'}
              </span>
              <span className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-[#D4CFC5] rounded-full hidden xs:block"></span>
              <span>By <strong className="text-[#5C1318] font-semibold">{activeRecipe.author}</strong></span>
              <span className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-[#D4CFC5] rounded-full hidden xs:block"></span>
              <span className="text-[#8C857B] text-[9px] sm:text-xs">
                {activeRecipe.publishedAt ? new Date(activeRecipe.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Published Recently'}
              </span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden border border-[#E6E2D9] shadow-md bg-white">
            <img
              src={activeRecipe.coverImage}
              alt={activeRecipe.title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[250px] sm:max-h-[300px] md:max-h-[400px] lg:max-h-[460px] object-cover"
              loading="lazy"
            />
          </div>

          {/* Recipe Introduction */}
          {recipeSections.intro.length > 0 && (
            <div className="bg-white rounded-xl sm:rounded-2xl md:rounded-3xl p-4 sm:p-5 md:p-8 border border-[#E6E2D9] shadow-sm">
              <p className="text-xs sm:text-sm md:text-base text-[#4A4640] leading-relaxed italic border-l-4 border-[#5C1318] pl-3 sm:pl-4">
                {recipeSections.intro[0]}
              </p>
            </div>
          )}

          {/* Ingredients & Instructions Tabs - Mobile */}
          <div className="sm:hidden bg-white rounded-2xl border border-[#E6E2D9] shadow-sm overflow-hidden">
            <div className="grid grid-cols-2 divide-x divide-[#E6E2D9] border-b border-[#E6E2D9]">
              <button
                onClick={() => setActiveTab('ingredients')}
                className={`py-3 text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-2 ${
                  activeTab === 'ingredients' 
                    ? 'text-[#5C1318] bg-[#FFF5F0] border-b-2 border-[#5C1318]' 
                    : 'text-[#8C857B] hover:text-[#5C1318]'
                }`}
              >
                <ListChecks className="w-3.5 h-3.5" />
                Ingredients
              </button>
              <button
                onClick={() => setActiveTab('instructions')}
                className={`py-3 text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-2 ${
                  activeTab === 'instructions' 
                    ? 'text-[#5C1318] bg-[#FFF5F0] border-b-2 border-[#5C1318]' 
                    : 'text-[#8C857B] hover:text-[#5C1318]'
                }`}
              >
                <CookingPot className="w-3.5 h-3.5" />
                Method
              </button>
            </div>
            <div className="p-4 sm:p-5">
              {activeTab === 'ingredients' ? (
                <div className="space-y-2">
                  {recipeSections.ingredients.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-2.5 sm:p-3 bg-[#FDFBF7] rounded-xl border border-[#F0ECE1] hover:border-[#FFD0B8] transition group">
                      <div className="w-2 h-2 bg-[#5C1318] rounded-full shrink-0 group-hover:scale-125 transition"></div>
                      <div className="flex-1">
                        {item.quantity && (
                          <span className="text-[10px] sm:text-xs font-bold text-[#5C1318] bg-[#FFF5F0] px-2 py-0.5 rounded-md mr-2">
                            {item.quantity}
                          </span>
                        )}
                        <span className="text-xs sm:text-sm text-[#4A4640] leading-relaxed">{item.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-4">
                  {recipeSections.instructions.map((step, idx) => (
                    <div key={idx} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#5C1318] text-white rounded-full flex items-center justify-center font-bold text-xs sm:text-sm shrink-0">
                          {idx + 1}
                        </div>
                        {idx < recipeSections.instructions.length - 1 && (
                          <div className="w-0.5 h-full bg-[#FFD0B8] my-1"></div>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[#4A4640] leading-relaxed pb-3 sm:pb-4">{step}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Ingredients & Instructions Side by Side - Desktop */}
          <div className="hidden sm:grid sm:grid-cols-5 gap-5 md:gap-6">
            {/* Ingredients Panel */}
            <div className="sm:col-span-2 bg-white rounded-2xl lg:rounded-3xl p-4 sm:p-5 md:p-6 lg:p-8 border border-[#E6E2D9] shadow-sm h-fit sticky top-4">
              <div className="flex items-center gap-2.5 mb-4 sm:mb-5 pb-3 border-b-2 border-[#5C1318]">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#5C1318] rounded-lg flex items-center justify-center">
                  <ListChecks className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
                </div>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-[#5C1318]" style={{ fontFamily: 'Georgia, serif' }}>
                  Ingredients
                </h3>
              </div>
              <div className="space-y-2">
                {recipeSections.ingredients.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-start gap-3 p-2.5 sm:p-3 rounded-lg hover:bg-[#FFF5F0] transition group cursor-default border border-transparent hover:border-[#FFD0B8]"
                  >
                    <div className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 bg-[#FDFBF7] border-2 border-[#5C1318] rounded flex items-center justify-center shrink-0 group-hover:bg-[#5C1318] transition">
                      <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-transparent group-hover:bg-[#D4AF37] rounded-full transition"></div>
                    </div>
                    <div className="flex-1">
                      {item.quantity && (
                        <span className="text-[10px] sm:text-xs font-bold text-[#5C1318] bg-[#FFF5F0] px-2 py-0.5 rounded-md inline-block mb-1">
                          {item.quantity}
                        </span>
                      )}
                      <span className="text-xs sm:text-sm text-[#4A4640] leading-relaxed block">{item.name}</span>
                    </div>
                  </div>
                ))}
              </div>
              {recipeSections.tips.length > 0 && (
                <div className="mt-5 sm:mt-6 pt-4 border-t-2 border-[#F0ECE1]">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 bg-[#FFF5F0] rounded-lg flex items-center justify-center">
                      <Flame className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FF6000]" />
                    </div>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#5C1318]">Chef's Tips</span>
                  </div>
                  <div className="space-y-2">
                    {recipeSections.tips.map((tip, idx) => (
                      <p key={idx} className="text-[10px] sm:text-xs text-[#5C5852] leading-relaxed bg-[#FDFBF7] p-2.5 rounded-lg border border-[#F0ECE1]">
                        {tip}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Instructions Panel */}
            <div className="sm:col-span-3 bg-white rounded-2xl lg:rounded-3xl p-4 sm:p-5 md:p-6 lg:p-8 border border-[#E6E2D9] shadow-sm">
              <div className="flex items-center gap-2.5 mb-4 sm:mb-6 pb-3 border-b-2 border-[#5C1318]">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#5C1318] rounded-lg flex items-center justify-center">
                  <CookingPot className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
                </div>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-[#5C1318]" style={{ fontFamily: 'Georgia, serif' }}>
                  Step-by-Step Method
                </h3>
              </div>
              <div className="space-y-4 sm:space-y-5">
                {recipeSections.instructions.map((step, idx) => (
                  <div key={idx} className="flex gap-3 sm:gap-4 group">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 sm:w-9 sm:h-10 bg-[#5C1318] text-[#D4AF37] rounded-full flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 group-hover:scale-110 transition shadow-sm border-2 border-[#5C1318]">
                        {idx + 1}
                      </div>
                      {idx < recipeSections.instructions.length - 1 && (
                        <div className="w-0.5 flex-1 bg-gradient-to-b from-[#5C1318] to-transparent my-1.5 min-h-[20px] sm:min-h-[30px]"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-2 sm:pb-3">
                      <p className="text-xs sm:text-sm md:text-base text-[#4A4640] leading-relaxed">{step}</p>
                      {idx === 0 && (
                        <div className="mt-2 sm:mt-3 flex items-center gap-2 text-[10px] sm:text-xs text-[#FF6000] bg-[#FFF5F0] px-2.5 sm:px-3 py-1.5 rounded-lg border border-[#FFD0B8] w-fit">
                          <Timer className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                          <span className="font-semibold">Prep time: 10 mins</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Buy Saffron CTA Box */}
          <div className="bg-gradient-to-br from-[#5C1318] to-[#8B1E1E] rounded-xl sm:rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-8 lg:p-10 text-center space-y-3 sm:space-y-4 md:space-y-5 shadow-lg">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#D4AF37]/20 rounded-2xl flex items-center justify-center mx-auto border border-[#D4AF37]/30 backdrop-blur-sm">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-[#D4AF37]" />
            </div>
            <div>
              <h4 className="font-serif text-base sm:text-lg md:text-xl font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>
                Enhance this recipe with Grade-1 Pure Kashmiri Saffron
              </h4>
              <p className="text-[10px] sm:text-xs md:text-sm text-[#D4AF37]/80 max-w-xl mx-auto mt-2">
                Maa Kesar Mongra Saffron delivers deep natural golden color, exquisite aroma, and rich medicinal antioxidants.
              </p>
            </div>
            <button
              onClick={() => navigate('/collections/all')}
              className="bg-[#D4AF37] hover:bg-[#C4A030] text-[#5C1318] text-[10px] sm:text-xs md:text-sm font-bold px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-3.5 rounded-full transition shadow-md hover:shadow-xl uppercase tracking-wider inline-flex items-center gap-2"
            >
              <Utensils className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              Shop Pure Kashmiri Saffron
            </button>
          </div>

          {/* Previous / Next Recipe Navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-4 border-t border-[#E6E2D9]">
            {prevRecipe && (
              <button
                onClick={() => {
                  setActiveRecipe(prevRecipe);
                  navigate(`/recipes/${prevRecipe.slug}`);
                  window.scrollTo(0, 0);
                }}
                className="bg-white border border-[#E6E2D9] p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl text-left hover:border-[#5C1318] transition group flex flex-col justify-between space-y-2 shadow-sm hover:shadow-md"
              >
                <span className="text-[9px] sm:text-xs font-bold uppercase tracking-wider text-[#8C857B] group-hover:text-[#5C1318] flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 rotate-180" />
                  Previous Recipe
                </span>
                <span className="font-serif font-bold text-xs sm:text-sm md:text-base text-[#5C1318] line-clamp-1" style={{ fontFamily: 'Georgia, serif' }}>
                  {prevRecipe.title}
                </span>
              </button>
            )}

            {nextRecipe && (
              <button
                onClick={() => {
                  setActiveRecipe(nextRecipe);
                  navigate(`/recipes/${nextRecipe.slug}`);
                  window.scrollTo(0, 0);
                }}
                className="bg-white border border-[#E6E2D9] p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl text-right hover:border-[#5C1318] transition group flex flex-col justify-between space-y-2 shadow-sm hover:shadow-md sm:col-start-2"
              >
                <span className="text-[9px] sm:text-xs font-bold uppercase tracking-wider text-[#8C857B] group-hover:text-[#5C1318] flex items-center justify-end gap-1.5">
                  Next Recipe
                  <ArrowRight className="w-3 h-3" />
                </span>
                <span className="font-serif font-bold text-xs sm:text-sm md:text-base text-[#5C1318] line-clamp-1" style={{ fontFamily: 'Georgia, serif' }}>
                  {nextRecipe.title}
                </span>
              </button>
            )}
          </div>

          {/* Leave a Comment Section */}
          <div className="bg-white rounded-xl sm:rounded-2xl md:rounded-3xl p-4 sm:p-5 md:p-8 lg:p-10 border border-[#E6E2D9] shadow-sm space-y-4 sm:space-y-5 md:space-y-6">
            <div className="flex items-center gap-3 pb-3 border-b-2 border-[#5C1318]">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#5C1318] rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
              </div>
              <h3 className="font-serif text-base sm:text-lg md:text-xl font-bold text-[#5C1318]" style={{ fontFamily: 'Georgia, serif' }}>
                Share Your Experience
              </h3>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("Thank you for your comment! It has been submitted for review.");
                (e.target as HTMLFormElement).reset();
              }}
              className="space-y-3 sm:space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#5C1318]">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full border border-[#E6E2D9] rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#5C1318] focus:ring-2 focus:ring-[#FFD0B8] bg-[#FDFBF7] transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#5C1318]">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    className="w-full border border-[#E6E2D9] rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#5C1318] focus:ring-2 focus:ring-[#FFD0B8] bg-[#FDFBF7] transition"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#5C1318]">
                  Your Review
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Share your thoughts or recipe variations..."
                  className="w-full border border-[#E6E2D9] rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#5C1318] focus:ring-2 focus:ring-[#FFD0B8] bg-[#FDFBF7] transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-[#5C1318] hover:bg-[#8B1E1E] text-[#D4AF37] text-[10px] sm:text-xs font-bold px-6 sm:px-7 py-2.5 sm:py-3 rounded-full transition shadow-sm hover:shadow-md uppercase tracking-wider flex items-center gap-2"
              >
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                Post Comment
              </button>
            </form>
          </div>

        </div>
      </div>
    );
  }

  // Grid view when no single recipe is selected
  return (
    <div className="bg-[#FDFBF7] min-h-screen py-6 sm:py-8 md:py-10 px-4 sm:px-6 lg:px-8 text-[#2D2A26]">
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8 md:space-y-10">

        {/* Navigation Tabs to Switch Between Recipes and Blogs */}
        <div className="flex items-center justify-between border-b border-[#E6E2D9] pb-3 sm:pb-4 flex-wrap gap-3">
          <div className="flex gap-2">
            <button
              onClick={() => navigate('/recipes')}
              className="bg-[#5C1318] text-[#D4AF37] px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-2.5 rounded-full text-[9px] sm:text-xs font-bold uppercase tracking-wider shadow-sm flex items-center gap-1.5"
            >
              <ChefHat className="w-3 h-3" />
              Recipes
            </button>
            <button
              onClick={() => navigate('/blogs')}
              className="bg-white text-[#5C5852] hover:text-[#5C1318] border border-[#E6E2D9] px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-2.5 rounded-full text-[9px] sm:text-xs font-bold uppercase tracking-wider transition"
            >
              Blogs & Stories
            </button>
          </div>
          <span className="text-[9px] sm:text-xs text-[#8C857B] hidden sm:inline-block">
            Maa Kesar Royal Kitchen
          </span>
        </div>

        {/* Header Banner */}
        <div className="text-center space-y-2 sm:space-y-3 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 bg-[#FFF5F0] border border-[#FFD0B8] text-[#5C1318] px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[9px] sm:text-xs font-bold uppercase tracking-widest">
            <ChefHat className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FF6000]" /> Authentic Kashmiri Culinary Traditions
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#5C1318]" style={{ fontFamily: 'Georgia, serif' }}>
            Recipes
          </h1>
          <p className="text-[10px] sm:text-xs md:text-sm text-[#5C5852] max-w-lg mx-auto px-4">
            Discover authentic Kashmiri recipes infused with the golden touch of pure Maa Kesar saffron
          </p>
        </div>

        {/* Recipes Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl border border-[#E6E2D9] overflow-hidden animate-pulse">
                <div className="aspect-square bg-[#F4F1EC]"></div>
                <div className="p-4 sm:p-5 md:p-6 space-y-3">
                  <div className="h-3 bg-[#F4F1EC] rounded w-1/3"></div>
                  <div className="h-4 sm:h-5 bg-[#F4F1EC] rounded w-3/4"></div>
                  <div className="h-3 sm:h-4 bg-[#F4F1EC] rounded w-full"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {recipes.map((recipe) => (
              <div
                key={recipe.id}
                onClick={() => {
                  setActiveRecipe(recipe);
                  navigate(`/recipes/${recipe.slug}`);
                  window.scrollTo(0, 0);
                }}
                className="bg-white rounded-2xl border border-[#E6E2D9] overflow-hidden shadow-sm hover:shadow-lg hover:border-[#5C1318] transition-all duration-300 cursor-pointer flex flex-col justify-between group"
              >
                <div className="aspect-square overflow-hidden bg-[#F4F1EC] relative">
                  <img
                    src={recipe.coverImage}
                    alt={recipe.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#5C1318]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-[#5C1318] text-[#D4AF37] text-[8px] sm:text-[9px] md:text-[10px] font-bold uppercase tracking-wider px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg shadow-sm flex items-center gap-1">
                    <Utensils className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    Recipe
                  </span>
                </div>

                <div className="p-4 sm:p-5 md:p-6 space-y-2 sm:space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 sm:gap-3 text-[9px] sm:text-[10px] md:text-[11px] text-[#8C857B] mb-1.5 sm:mb-2 flex-wrap">
                      <span className="flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#FF6000]" /> 
                        {recipe.readTime || '5 min'}
                      </span>
                      <span className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-[#D4CFC5] rounded-full"></span>
                      <span className="text-[8px] sm:text-[10px]">{recipe.author}</span>
                    </div>
                    <h2 className="font-serif font-bold text-sm sm:text-base md:text-lg text-[#5C1318] group-hover:text-[#8B1E1E] transition line-clamp-2" style={{ fontFamily: 'Georgia, serif' }}>
                      {recipe.title}
                    </h2>
                    <p className="text-[9px] sm:text-xs text-[#5C5852] line-clamp-2 mt-1 sm:mt-2 leading-relaxed">{recipe.excerpt}</p>
                  </div>

                  <span className="text-[9px] sm:text-xs font-bold text-[#5C1318] flex items-center gap-1.5 group-hover:gap-2 transition-all pt-2 sm:pt-3 mt-2 sm:mt-3 border-t border-[#F0ECE1]">
                    View Recipe <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && recipes.length === 0 && (
          <div className="text-center py-12 sm:py-16 space-y-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#FFF5F0] rounded-2xl flex items-center justify-center mx-auto border border-[#FFD0B8]">
              <ChefHat className="w-6 h-6 sm:w-7 sm:h-7 text-[#FF6000]" />
            </div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#5C1318]" style={{ fontFamily: 'Georgia, serif' }}>
              No Recipes Found
            </h3>
            <p className="text-xs sm:text-sm text-[#8C857B] max-w-md mx-auto">
              We're working on new authentic Kashmiri recipes. Check back soon!
            </p>
          </div>
        )}

      </div>
    </div>
  );
};