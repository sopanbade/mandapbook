
import React, { useState } from 'react';
import { useAppContext } from '../../hooks/useAppContext';
import { Icon } from '../common/Icon';

interface ReviewFormProps {
  venueId: string;
  onReviewSubmit: () => void;
}

const StarRating: React.FC<{ rating: number; setRating: (rating: number) => void }> = ({ rating, setRating }) => {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="flex items-center space-x-1">
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;
        return (
          <button
            type="button"
            key={starValue}
            className="focus:outline-none"
            onClick={() => setRating(starValue)}
            onMouseEnter={() => setHoverRating(starValue)}
            onMouseLeave={() => setHoverRating(0)}
            aria-label={`Rate ${starValue} stars`}
          >
            <Icon
              name="star"
              className={`w-8 h-8 cursor-pointer transition-colors ${
                starValue <= (hoverRating || rating)
                  ? 'text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};


const ReviewForm: React.FC<ReviewFormProps> = ({ venueId, onReviewSubmit }) => {
  const { addReview } = useAppContext();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      setError('Please select a star rating.');
      return;
    }
    if (comment.trim() === '') {
      setError('Please write a comment.');
      return;
    }
    setError('');
    addReview(venueId, { rating, comment });
    setRating(0);
    setComment('');
    onReviewSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-orange-50/50 p-6 rounded-lg border border-orange-100">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Write your review</h3>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Your Rating</label>
        <StarRating rating={rating} setRating={setRating} />
      </div>
      <div className="mb-4">
        <label htmlFor="comment" className="block text-sm font-medium text-gray-700">Your Comment</label>
        <textarea
          id="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-orange-500 focus:border-orange-500"
          placeholder="Share your experience..."
        />
      </div>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      <button
        type="submit"
        className="w-full bg-orange-600 text-white font-bold py-2 px-4 rounded-md hover:bg-orange-700 transition-colors"
      >
        Submit Review
      </button>
    </form>
  );
};

export default ReviewForm;