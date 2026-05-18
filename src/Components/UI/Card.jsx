import { cardClasses } from '../../config/theme';

export const Card = ({ 
  children, 
  className = '', 
  interactive = true,
  ...props 
}) => {
  const interactive_class = interactive ? cardClasses.hover : '';
  
  return (
    <div
      className={`${cardClasses.base} ${interactive_class} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
