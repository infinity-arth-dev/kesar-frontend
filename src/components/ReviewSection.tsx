import React, { useState, useEffect } from 'react';
import { Star, CheckCircle, MessageSquare } from 'lucide-react';
import { Review } from '../types';
import { reviewService } from '../services/reviewService';
import toast from "react-hot-toast";

interface ReviewSectionProps {
  productId: string;
  productTitle: string;
}

export const ReviewSection: React.FC<ReviewSectionProps> = ({ productId, productTitle }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  // New review form state
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const fetchReviews = async () => {
    try {
      const data = await reviewService.getReviewsByProduct(productId);
      setReviews(data);
    } catch (err) {
      toast.error("Failed to fetch reviews");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName || !body) return;
    setSubmitting(true);

    try {
      const created = await reviewService.createReview({
        productId,
        authorName,
        rating,
        title,
        body,
      });

      if (created) {
        setSuccessMsg('Thank you! Your verified review has been published.');
        setAuthorName('');
        setTitle('');
        setBody('');
        setRating(5);
        fetchReviews();
        setTimeout(() => {
          setSuccessMsg('');
          setModalOpen(false);
        }, 2000);
      } else {
        toast.error("Failed to submit review");
      }
    } catch (err) {
      toast.error("An error occurred while submitting your review");
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0';

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#EAD8C0] space-y-8">
      
      {/* Review Header & Aggregate Rating */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-gray-100">
        <div>
          <h3 className="font-serif text-2xl font-bold text-[#5C1318]">Customer Reviews & Experiences</h3>
          <p className="text-xs text-gray-500 mt-1">
            Real feedback from verified households, home chefs, and practitioners across India.
          </p>
        </div>

        <div className="flex items-center gap-6 bg-[#FAF6F0] p-4 rounded-xl border border-[#EAD8C0]/60">
          <div className="text-center">
            <span className="font-serif text-3xl font-extrabold text-[#5C1318]">{avgRating}</span>
            <div className="flex text-[#D96B27] mt-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4 h-4 fill-[#D96B27]" />
              ))}
            </div>
            <span className="text-[10px] text-gray-500">{reviews.length} Verified Reviews</span>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="bg-[#5C1318] hover:bg-[#3D1A1F] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-xs"
          >
            <MessageSquare className="w-4 h-4 text-[#D4AF37]" /> Write a Review
          </button>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {loading ? (
          <p className="text-xs text-gray-400">Loading reviews...</p>
        ) : reviews.length === 0 ? (
          <p className="text-xs text-gray-500 py-4">
            No reviews yet for this product. Be the first to share your experience with Maa Kesar Saffron!
          </p>
        ) : (
          reviews.map((rev) => (
            <div key={rev.id} className="p-4 bg-[#FAF6F0]/60 rounded-xl border border-[#EAD8C0]/40 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-[#5C1318]">{rev.authorName}</span>
                  <span className="text-[10px] bg-green-100 text-green-800 font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Verified Buyer
                  </span>
                </div>
                <span className="text-[10px] text-gray-400">
                  {new Date(rev.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex text-[#D96B27]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-3.5 h-3.5 ${
                        star <= rev.rating ? 'fill-[#D96B27]' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <h4 className="font-bold text-xs text-gray-900">{rev.title}</h4>
              </div>

              <p className="text-xs text-gray-700 leading-relaxed">{rev.body}</p>
            </div>
          ))
        )}
      </div>

      {/* Review Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-2xl p-6 shadow-2xl border border-gray-200 space-y-4">
            <h4 className="font-serif text-lg font-bold text-[#5C1318]">
              Write a Review for {productTitle}
            </h4>

            {successMsg ? (
              <div className="p-4 bg-green-50 text-green-800 text-xs rounded-xl font-bold flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                {successMsg}
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Your Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setRating(s)}
                        className="p-1.5 focus:outline-none"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            s <= rating ? 'fill-[#D96B27] text-[#D96B27]' : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-lg p-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Review Headline</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Pure aroma, divine golden color in milk!"
                    className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-lg p-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Detailed Feedback</label>
                  <textarea
                    required
                    rows={4}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Describe how you tested the purity, aroma, flavor in dishes, or shipping speed..."
                    className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-lg p-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-lg transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-[#D96B27] hover:bg-[#B84A12] text-white text-xs font-semibold px-5 py-2 rounded-lg transition"
                  >
                    {submitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};