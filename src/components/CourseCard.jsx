import React from 'react';
import PropTypes from 'prop-types';
import './CourseCard.css';

const CourseCard = ({ title, description, lessons, duration, level }) => {
    return (
        <div className="course-card">
            <h2 className="course-title">{title}</h2>
            <p className="course-description">{description}</p>
            <div className="course-info">
                <span className="course-lessons">{lessons} Lessons</span>
                <span className="course-duration">{duration}</span>
                <span className="course-level badge">{level}</span>
            </div>
        </div>
    );
};

CourseCard.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    lessons: PropTypes.number.isRequired,
    duration: PropTypes.string.isRequired,
    level: PropTypes.string.isRequired,
};

export default CourseCard;