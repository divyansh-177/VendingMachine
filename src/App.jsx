import { useState, useEffect } from 'react';
import { Grid, Ban, Coffee, ShoppingBag, ArrowRight, CreditCard, RefreshCcw } from 'lucide-react';

export default function VendingMachine() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [inputMoney, setInputMoney] = useState(0);
  const [displayMessage, setDisplayMessage] = useState('Select an item');
  const [dispensing, setDispensing] = useState(false);
  const [change, setChange] = useState(0);

  // Color scheme
  const colors = {
    primary: '#2563eb',       // Vibrant blue
    primaryDark: '#1d4ed8',   // Darker blue
    secondary: '#f59e0b',     // Amber
    background: '#f8fafc',    // Light gray
    panel: '#ffffff',         // White
    accent: '#10b981',        // Emerald green
    accentDark: '#059669',    // Darker green
    text: '#1e293b',          // Dark slate
    textLight: '#64748b',     // Gray
    border: '#e2e8f0',        // Light border
    displayBg: '#1e293b',     // Dark display background
    displayText: '#f8fafc',   // Light display text
    buttonHover: '#f1f5f9',   // Very light gray
    error: '#ef4444',         // Red
    success: '#22c55e',       // Green
  };

  const products = [
    { id: 'A1', name: 'Coffee', price: 2.50, icon: Coffee, color: '#c2410c' },
    { id: 'A2', name: 'Tea', price: 2.00, icon: Coffee, color: '#065f46' },
    { id: 'A3', name: 'Water', price: 1.50, icon: Coffee, color: '#0369a1' },
    { id: 'B1', name: 'Cola', price: 1.75, icon: Coffee, color: '#831843' },
    { id: 'B2', name: 'Energy Drink', price: 3.00, icon: Coffee, color: '#854d0e' },
    { id: 'B3', name: 'Juice', price: 2.25, icon: Coffee, color: '#5b21b6' },
    { id: 'C1', name: 'Chips', price: 1.25, icon: ShoppingBag, color: '#78350f' },
    { id: 'C2', name: 'Chocolate', price: 1.50, icon: ShoppingBag, color: '#451a03' },
    { id: 'C3', name: 'Candy', price: 1.00, icon: ShoppingBag, color: '#6b21a8' },
  ];

  const handleItemSelect = (item) => {
    setSelectedItem(item);
    setDisplayMessage(`Selected: ${item.name} - $${item.price.toFixed(2)}`);
  };

  const handleAddMoney = (amount) => {
    setInputMoney(prev => prev + amount);
  };

  const handlePurchase = () => {
    if (!selectedItem) {
      setDisplayMessage('Please select an item first');
      return;
    }

    if (inputMoney < selectedItem.price) {
      setDisplayMessage(`Insufficient funds. Need $${(selectedItem.price - inputMoney).toFixed(2)} more`);
      return;
    }

    setDispensing(true);
    setDisplayMessage(`Dispensing ${selectedItem.name}...`);
    setChange(inputMoney - selectedItem.price);
    
    setTimeout(() => {
      setDispensing(false);
      setDisplayMessage(`Enjoy your ${selectedItem.name}! Change: $${(inputMoney - selectedItem.price).toFixed(2)}`);
    }, 2000);
  };

  const handleReset = () => {
    setSelectedItem(null);
    setInputMoney(0);
    setDisplayMessage('Select an item');
    setChange(0);
  };

  useEffect(() => {
    if (selectedItem && inputMoney >= selectedItem.price) {
      setDisplayMessage(`Ready to purchase ${selectedItem.name}`);
    } else if (selectedItem) {
      setDisplayMessage(`Selected: ${selectedItem.name} - $${selectedItem.price.toFixed(2)}`);
    }
  }, [inputMoney, selectedItem]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      width: '100%',
      maxWidth: '64rem',
      margin: '2rem auto',
      backgroundColor: colors.panel,
      borderRadius: '0.75rem',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      overflow: 'hidden',
      border: `1px solid ${colors.border}`,
      fontFamily: '"Inter", sans-serif'
    }}>
      {/* Vending Machine Header */}
      <div style={{
        width: '100%',
        background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)`,
        padding: '1.25rem',
        textAlign: 'center',
        borderBottom: `1px solid ${colors.border}`,
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
      }}>
        <h1 style={{
          fontSize: '1.75rem',
          fontWeight: '800',
          color: 'white',
          margin: 0,
          letterSpacing: '0.025em',
          textTransform: 'uppercase'
        }}>Vending Machine</h1>
      </div>
      
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        '@media (min-width: 768px)': {
          flexDirection: 'row'
        }
      }}>
        {/* Products Display */}
        <div style={{
          width: '100%',
          padding: '1.5rem',
          borderRight: `1px solid ${colors.border}`,
          backgroundColor: colors.background,
          '@media (min-width: 768px)': {
            width: '66.666667%'
          }
        }}>
          <div style={{
            backgroundColor: colors.panel,
            padding: '1rem',
            borderRadius: '0.5rem',
            marginBottom: '1.5rem',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            border: `1px solid ${colors.border}`
          }}>
            <div style={{
              backgroundColor: colors.displayBg,
              color: colors.displayText,
              padding: '1rem',
              borderRadius: '0.375rem',
              fontFamily: '"Roboto Mono", monospace',
              textAlign: 'center',
              minHeight: '3rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.125rem',
              fontWeight: '500',
              letterSpacing: '0.05em',
              border: '4px inset #334155',
              textShadow: '0 0 5px rgba(56, 189, 248, 0.5)'
            }}>
              {displayMessage}
            </div>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '0.75rem'
          }}>
            {products.map((product) => {
              const Icon = product.icon;
              const isSelected = selectedItem?.id === product.id;
              return (
                <div 
                  key={product.id}
                  onClick={() => handleItemSelect(product)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1rem 0.5rem',
                    borderWidth: '2px',
                    borderRadius: '0.5rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    borderColor: isSelected ? colors.primary : colors.border,
                    backgroundColor: isSelected ? '#e0e7ff' : colors.panel,
                    boxShadow: isSelected 
                      ? `0 0 0 3px rgba(37, 99, 235, 0.3)` 
                      : '0 1px 2px rgba(0, 0, 0, 0.05)',
                    ':hover': {
                      borderColor: isSelected ? colors.primary : colors.primary,
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  <div style={{
                    width: '3rem',
                    height: '3rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: product.color + '20', // Add opacity
                    color: product.color,
                    borderRadius: '0.375rem',
                    marginBottom: '0.75rem',
                    fontSize: '1.25rem'
                  }}>
                    <Icon size={24} />
                  </div>
                  <div style={{ 
                    textAlign: 'center',
                    width: '100%'
                  }}>
                    <div style={{ 
                      fontWeight: '800',
                      color: colors.primary,
                      fontSize: '1.1rem',
                      marginBottom: '0.25rem'
                    }}>{product.id}</div>
                    <div style={{ 
                      fontSize: '0.95rem',
                      fontWeight: '600',
                      color: colors.text,
                      marginBottom: '0.25rem',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>{product.name}</div>
                    <div style={{ 
                      fontSize: '1rem', 
                      fontWeight: '700', 
                      color: colors.accentDark,
                      backgroundColor: '#f0fdf4',
                      padding: '0.25rem 0',
                      borderRadius: '0.25rem'
                    }}>
                      ${product.price.toFixed(2)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Controls and Money Input */}
        <div style={{
          width: '100%',
          padding: '1.5rem',
          backgroundColor: colors.panel,
          borderLeft: `1px solid ${colors.border}`,
          '@media (min-width: 768px)': {
            width: '33.333333%'
          }
        }}>
          <div style={{
            marginBottom: '1.5rem',
            padding: '1.25rem',
            backgroundColor: colors.background,
            border: `1px solid ${colors.border}`,
            borderRadius: '0.5rem',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
          }}>
            <h2 style={{
              fontSize: '1.25rem',
              fontWeight: '700',
              marginBottom: '1rem',
              color: colors.text,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <CreditCard size={20} />
              Money Input
            </h2>
            <div style={{
              fontSize: '2rem',
              fontFamily: '"Roboto Mono", monospace',
              textAlign: 'center',
              padding: '1rem',
              backgroundColor: colors.panel,
              borderRadius: '0.5rem',
              marginBottom: '1.5rem',
              border: `2px solid ${colors.border}`,
              fontWeight: '700',
              color: colors.accentDark,
              boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.1)',
              letterSpacing: '0.05em'
            }}>
              ${inputMoney.toFixed(2)}
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.75rem'
            }}>
              {[0.25, 0.50, 1.00, 5.00].map((amount) => (
                <button 
                  key={amount}
                  onClick={() => handleAddMoney(amount)}
                  style={{
                    backgroundColor: colors.panel,
                    border: `1px solid ${colors.border}`,
                    padding: '0.75rem',
                    borderRadius: '0.5rem',
                    fontSize: '1rem',
                    fontWeight: '700',
                    color: colors.text,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.25rem',
                    ':hover': {
                      backgroundColor: colors.buttonHover,
                      transform: 'translateY(-1px)',
                      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
                    },
                    ':active': {
                      transform: 'translateY(0)'
                    }
                  }}
                >
                  <span style={{ color: colors.accent }}>+</span> 
                  ${amount.toFixed(2)}
                </button>
              ))}
            </div>
          </div>

          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '0.75rem',
            marginBottom: '1.5rem'
          }}>
            <button 
              onClick={handlePurchase}
              disabled={dispensing || !selectedItem || inputMoney < (selectedItem?.price || 0)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1rem',
                borderRadius: '0.5rem',
                backgroundColor: dispensing || !selectedItem || inputMoney < (selectedItem?.price || 0) 
                  ? colors.border 
                  : colors.accent,
                color: 'white',
                cursor: dispensing || !selectedItem || inputMoney < (selectedItem?.price || 0) 
                  ? 'not-allowed' 
                  : 'pointer',
                fontWeight: '700',
                fontSize: '1.1rem',
                border: 'none',
                transition: 'all 0.2s ease',
                boxShadow: dispensing || !selectedItem || inputMoney < (selectedItem?.price || 0)
                  ? 'none'
                  : `0 4px 6px -1px ${colors.accent}20, 0 2px 4px -1px ${colors.accent}10`,
                ':hover': {
                  backgroundColor: dispensing || !selectedItem || inputMoney < (selectedItem?.price || 0) 
                    ? colors.border 
                    : colors.accentDark,
                  transform: dispensing || !selectedItem || inputMoney < (selectedItem?.price || 0)
                    ? 'none'
                    : 'translateY(-1px)',
                  boxShadow: dispensing || !selectedItem || inputMoney < (selectedItem?.price || 0)
                    ? 'none'
                    : `0 10px 15px -3px ${colors.accent}20, 0 4px 6px -2px ${colors.accent}10`
                },
                ':active': {
                  transform: 'translateY(0)'
                }
              }}
            >
              {dispensing ? (
                <>
                  <RefreshCcw size={20} style={{ 
                    animation: 'spin 1s linear infinite',
                    marginRight: '0.75rem' 
                  }} />
                  Dispensing...
                </>
              ) : (
                <>
                  <CreditCard size={20} style={{ marginRight: '0.75rem' }} />
                  Purchase Now
                </>
              )}
            </button>

            <button 
              onClick={handleReset}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1rem',
                backgroundColor: colors.border,
                color: colors.text,
                fontWeight: '600',
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                ':hover': {
                  backgroundColor: '#d1d5db',
                  transform: 'translateY(-1px)',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
                },
                ':active': {
                  transform: 'translateY(0)'
                }
              }}
            >
              <RefreshCcw size={20} style={{ marginRight: '0.75rem' }} />
              Reset Transaction
            </button>
          </div>

          {change > 0 && (
            <div style={{
              marginTop: '1rem',
              padding: '1rem',
              backgroundColor: '#f0fdf9',
              border: `1px solid ${colors.accent}40`,
              borderRadius: '0.5rem',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
              animation: 'fadeIn 0.3s ease-out'
            }}>
              <h3 style={{ 
                fontWeight: '700',
                color: colors.accentDark,
                marginBottom: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <ShoppingBag size={18} />
                Change Returned
              </h3>
              <p style={{ 
                fontSize: '1.5rem', 
                fontFamily: '"Roboto Mono", monospace',
                fontWeight: '700',
                color: colors.accentDark,
                margin: 0
              }}>
                ${change.toFixed(2)}
              </p>
            </div>
          )}
          
          {dispensing && (
            <div style={{
              marginTop: '1rem',
              padding: '1rem',
              backgroundColor: '#ecfdf5',
              border: `1px solid ${colors.accent}40`,
              borderRadius: '0.5rem',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
              animation: 'pulse 2s infinite'
            }}>
              <div style={{ 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: colors.accentDark,
                fontWeight: '600'
              }}>
                <ArrowRight size={20} style={{ 
                  animation: 'bounceRight 1s infinite',
                  marginRight: '0.75rem' 
                }} />
                <span>Item dispensing...</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}