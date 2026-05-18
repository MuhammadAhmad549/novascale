import { buttonClasses } from '../../config/theme';

export const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '',
  as: Component = 'button',
  disabled = false,
  ...props 
}) => {
  const variantClass = buttonClasses[variant] || buttonClasses.primary;
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3 text-base',
  };

  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <Component
      className={`${buttonClasses.base} ${variantClass} ${sizeClasses[size]} ${disabledClass} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Button;
