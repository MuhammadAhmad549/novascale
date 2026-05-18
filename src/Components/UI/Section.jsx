import { sectionClasses } from '../../config/theme';

export const Section = ({ 
  id, 
  children, 
  className = '', 
  containerClass = '',
  background = 'transparent',
  ...props 
}) => {
  const bgClass = {
    transparent: 'bg-transparent',
    dark: 'bg-[#0B0F1A]',
    darker: 'bg-[#050816]',
  }[background] || 'bg-transparent';

  return (
    <section
      id={id}
      className={`${bgClass} ${sectionClasses.padding} ${className}`}
      {...props}
    >
      <div className={`${sectionClasses.container} ${containerClass}`}>
        {children}
      </div>
    </section>
  );
};

export default Section;
