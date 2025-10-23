import React from 'react';
import { BsEyeFill, BsStarFill, BsStarHalf, BsBookmark } from 'react-icons/bs';
import { FaUserCircle } from 'react-icons/fa'; 
import moment from 'moment'; 

const NewsCard = ({ news }) => {
  const {
    title,
    rating,
    total_view,
    author,
    thumbnail_url,
    details,
    tags,
    others,
  } = news;

  // Function to render star rating dynamically
  const renderStars = (starCount) => {
    // We use Math.floor and the modulo operator to determine full, half, and empty stars
    const fullStars = Math.floor(starCount);
    const hasHalfStar = starCount % 1 !== 0;
    const stars = [];

    // Full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(<BsStarFill key={`full-${i}`} className="text-yellow-500 w-4 h-4" />);
    }

    // Half star
    if (hasHalfStar) {
      stars.push(<BsStarHalf key="half" className="text-yellow-500 w-4 h-4" />);
    }

    // Gray stars for remaining
    const remainingStars = 5 - Math.ceil(starCount);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<BsStarFill key={`empty-${i}`} className="text-gray-300 w-4 h-4" />);
    }

    return <div className="flex gap-0.5">{stars}</div>;
  };

  // Format date: "2025-04-22"
  const formattedDate = moment(author.published_date).format('YYYY-MM-DD');
  
  // Format view count: "12.3K"
  const formattedViews = Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1
  }).format(total_view);

  // Use DaisyUI's card component structure
  return (
    <div className="card w-full bg-white shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-gray-100 max-w-lg mx-auto">
      
      {/* 1. Header Section (Author & Save/Share Icons) */}
      <div className="flex items-center p-4">
        {/* Author Details */}
        <div className="avatar mr-3">
          <div className="w-10 rounded-full">
            {author.img ? (
              <img src={author.img} alt={author.name} />
            ) : (
              <FaUserCircle className="w-10 h-10 text-gray-400" /> // Fallback icon
            )}
          </div>
        </div>
        
        {/* Name and Date */}
        <div className="flex-grow">
          <p className="font-semibold text-gray-800">{author.name}</p>
          <p className="text-sm text-gray-500">{formattedDate}</p>
        </div>

        {/* Action Icons (Save and Share) - using simple buttons for clarity */}
        <button className="btn btn-ghost btn-circle text-gray-500 hover:text-gray-800">
            <BsBookmark className="h-5 w-5" />
        </button>
        <button className="btn btn-ghost btn-circle text-gray-500 hover:text-gray-800">
             {/* Share Icon (using DaisyUI's example icon for consistency with the screenshot's placement) */}
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.593 9 11.83 9 11c0-4.97 4.03-9 9-9s9 4.03 9 9-4.03 9-9 9c-.83 0-1.59-.114-2.342-.316l-4.707 4.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4.707-4.707z" /></svg>
        </button>
      </div>
      
      {/* 2. Content & Image */}
      <div className="px-4 pb-4">
        
        {/* Title */}
        <h2 className="text-2xl font-extrabold text-gray-900 mb-3 leading-snug hover:text-blue-600 transition-colors cursor-pointer">
          {title}
        </h2>
        
        {/* Image (Thumbnail) */}
        <figure className="mb-4 rounded-lg overflow-hidden">
            <img 
                src={thumbnail_url} 
                alt={title} 
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
            />
        </figure>
        
        {/* Badges/Tags (Today's Pick & Trending) */}
        <div className="flex flex-wrap gap-2 mb-3">
            {/* Conditional Badges */}
            {others.is_today_pick && (
                <div className="badge badge-info gap-1 text-white font-medium">
                    ✨ Today's Pick
                </div>
            )}
            {others.is_trending && (
                <div className="badge badge-error gap-1 text-white font-medium">
                    🔥 Trending
                </div>
            )}
            {/* Displaying some relevant tags from the array */}
             {tags.slice(0, 3).map(tag => (
                <div key={tag} className="badge badge-outline text-gray-500 border-gray-300">{tag}</div>
            ))}
        </div>

        {/* Truncated Details */}
        <p className="text-gray-700 mb-2">
          {details.substring(0, 150)}...
        </p>
        <button className="text-blue-600 font-bold hover:underline">
          Read More
        </button>
      </div>
      
      {/* Separator line */}
      <hr className="mx-4 border-t border-gray-100"/>

      {/* 3. Footer Section (Rating & Views) */}
      <div className="card-actions justify-between items-center p-4 pt-2">
        
        {/* Rating Section */}
        <div className="flex items-center">
            {renderStars(rating.number)}
            <span className="ml-2 text-md font-semibold text-gray-800">
                {rating.number}
            </span>
            <span className="ml-1 text-sm text-gray-500">
                ({rating.badge})
            </span>
        </div>
        
        {/* Views Count */}
        <div className="flex items-center text-gray-500">
          <BsEyeFill className="w-5 h-5 mr-1" />
          <span className="text-lg font-medium">{formattedViews}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;