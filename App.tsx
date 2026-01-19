import React, { useState, useEffect } from 'react';

interface Vehicle {
  id: string;
  name: string;
  type: 'car' | 'bike' | 'scooter';
  battery: string;
  range: string;
  color: string;
}

const vehicles: Vehicle[] = [
  { id: 'nexon', name: 'Tata Nexon EV', type: 'car', battery: '30.2 kWh', range: '312 km', color: '#FF6B35' },
  { id: 'zs-ev', name: 'MG ZS EV', type: 'car', battery: '50.3 kWh', range: '461 km', color: '#4ECDC4' },
  { id: 'i20', name: 'Hyundai i20 EV', type: 'car', battery: '38.3 kWh', range: '304 km', color: '#45B7D1' },
  { id: 's1-pro', name: 'Ola S1 Pro', type: 'scooter', battery: '4 kWh', range: '181 km', color: '#96CEB4' },
  { id: 'ather-450x', name: 'Ather 450X', type: 'scooter', battery: '3.7 kWh', range: '146 km', color: '#FECA57' },
  { id: 'bajaj-chetak', name: 'Bajaj Chetak', type: 'scooter', battery: '3 kWh', range: '127 km', color: '#FF9FF3' }
];

function App() {
  const [currentSlide, setCurrentSlide] = useState<'selection' | 'stations'>('selection');
  const [selectedType, setSelectedType] = useState<'car' | 'bike' | 'scooter' | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [cardAnimations, setCardAnimations] = useState<boolean[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    // Trigger card animations with delay
    const timer = setTimeout(() => {
      setCardAnimations([true, true, true, true, true]);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const filteredVehicles = selectedType ? vehicles.filter(v => v.type === selectedType) : vehicles;

  const handleTypeSelect = (type: 'car' | 'bike' | 'scooter') => {
    setSelectedType(selectedType === type ? null : type);
    setSelectedVehicle(null);
  };

  const handleVehicleSelect = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
  };

  const handleFindStations = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide('stations');
      setIsTransitioning(false);
      // Trigger station card animations
      setTimeout(() => {
        setCardAnimations([true, true, true, true]);
      }, 300);
    }, 400);
  };

  const handleBackToSelection = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide('selection');
      setIsTransitioning(false);
    }, 400);
  };

  const getDirections = (stationName: string) => {
    // Simulate Google Maps URL
    alert(`Opening directions to ${stationName} in Google Maps!`);
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
      color: '#fff',
      minHeight: '100vh',
      padding: '40px',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      overflow: 'auto',
      position: 'relative'
    }} className="hide-scrollbar">
      {/* Animated background particles */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0
      }}>
        {[...Array(20)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: '4px',
            height: '4px',
            backgroundColor: '#00ff88',
            borderRadius: '50%',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: 0.3,
            animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`
          }} />
        ))}
      </div>

      {/* Slide Container */}
      <div style={{
        position: 'relative',
        width: '100%',
        minHeight: 'calc(100vh - 80px)',
        overflow: 'auto'
      }} className="hide-scrollbar">
        {/* Selection Slide */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: currentSlide === 'selection' ? '0' : isTransitioning ? '-100%' : '-100%',
          width: '100%',
          minHeight: '100%',
          transition: 'left 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          opacity: currentSlide === 'selection' && !isTransitioning ? 1 : isTransitioning ? 0.5 : 0,
          zIndex: currentSlide === 'selection' ? 2 : 1,
          overflow: 'auto'
        }} className="hide-scrollbar">
          <div style={{
            maxWidth: '900px',
            margin: '0 auto',
            position: 'relative',
            zIndex: 1,
            minHeight: 'calc(100vh - 80px)'
          }}>
            {/* Animated Header */}
            <div style={{
              textAlign: 'center',
              marginBottom: '50px',
              transform: isVisible ? 'translateY(0)' : 'translateY(-50px)',
              opacity: isVisible ? 1 : 0,
              transition: 'all 1s ease-out'
            }}>
              <h1 style={{
                fontSize: '56px',
                fontWeight: '800',
                marginBottom: '20px',
                background: 'linear-gradient(45deg, #00ff88, #00d4ff, #ff6b6b, #ffd93d)',
                backgroundSize: '400% 400%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'gradientShift 4s ease-in-out infinite',
                textShadow: '0 0 40px rgba(0, 255, 136, 0.5)'
              }}>
                ⚡ CHARGE BUDDY
              </h1>

              <p style={{
                fontSize: '22px',
                color: '#b8c5d1',
                marginBottom: '0',
                fontWeight: '300'
              }}>
                Find nearby charging stations and plan your electric journey
              </p>
            </div>

            {/* Location Card */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#fff',
              padding: '25px',
              borderRadius: '20px',
              marginBottom: '30px',
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              opacity: isVisible ? 1 : 0,
              transition: 'all 0.8s ease-out 0.2s',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <div style={{
                  width: '12px',
                  height: '12px',
                  backgroundColor: '#00ff88',
                  borderRadius: '50%',
                  marginRight: '12px',
                  animation: 'pulse 2s infinite'
                }}></div>
                <h2 style={{ margin: 0, fontSize: '24px', fontWeight: '600' }}>📍 Current Location</h2>
              </div>
              <p style={{ fontSize: '18px', margin: '0 0 8px 0', fontWeight: '500' }}>Mumbai, Maharashtra</p>
              <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0 }}>Coordinates: 19.0760°N, 72.8777°E</p>
            </div>

            {/* Vehicle Selection */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#fff',
              padding: '25px',
              borderRadius: '20px',
              marginBottom: '30px',
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              opacity: isVisible ? 1 : 0,
              transition: 'all 0.8s ease-out 0.4s',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
            }}>
              <h2 style={{ marginBottom: '20px', fontSize: '24px', fontWeight: '600' }}>🚗 Select Your Vehicle</h2>

              {/* Vehicle Type Buttons */}
              <div style={{ display: 'flex', gap: '12px', marginBottom: '25px', flexWrap: 'wrap' }}>
                {[
                  { type: 'car' as const, emoji: '🚗', label: 'Car', color: '#FF6B35' },
                  { type: 'scooter' as const, emoji: '🛵', label: 'Scooter', color: '#4ECDC4' },
                  { type: 'bike' as const, emoji: '🏍️', label: 'Bike', color: '#45B7D1' }
                ].map(({ type, emoji, label, color }) => (
                  <button
                    key={type}
                    onClick={() => handleTypeSelect(type)}
                    style={{
                      padding: '14px 24px',
                      border: `2px solid ${selectedType === type ? color : 'rgba(255, 255, 255, 0.3)'}`,
                      borderRadius: '12px',
                      backgroundColor: selectedType === type ? `${color}20` : 'transparent',
                      color: selectedType === type ? color : '#fff',
                      fontWeight: '600',
                      fontSize: '16px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      transform: selectedType === type ? 'scale(1.05)' : 'scale(1)',
                      boxShadow: selectedType === type ? `0 0 20px ${color}50` : 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                    onMouseEnter={(e) => {
                      if (selectedType !== type) {
                        e.currentTarget.style.transform = 'scale(1.02)';
                        e.currentTarget.style.borderColor = color;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedType !== type) {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                      }
                    }}
                  >
                    {emoji} {label}
                  </button>
                ))}
              </div>

              {/* Vehicle Models */}
              {selectedType && (
                <div style={{
                  opacity: selectedType ? 1 : 0,
                  transform: selectedType ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.5s ease-out'
                }}>
                  <h3 style={{ marginBottom: '15px', fontSize: '18px', color: '#94a3b8' }}>Available Models:</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '12px' }}>
                    {filteredVehicles.map((vehicle, index) => (
                      <div
                        key={vehicle.id}
                        onClick={() => handleVehicleSelect(vehicle)}
                        style={{
                          padding: '16px',
                          border: `2px solid ${selectedVehicle?.id === vehicle.id ? vehicle.color : 'rgba(255, 255, 255, 0.2)'}`,
                          borderRadius: '12px',
                          backgroundColor: selectedVehicle?.id === vehicle.id ? `${vehicle.color}15` : 'rgba(255, 255, 255, 0.05)',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          transform: selectedVehicle?.id === vehicle.id ? 'scale(1.02)' : 'scale(1)',
                          opacity: cardAnimations[index] ? 1 : 0,
                          transition: 'all 0.5s ease-out',
                          transitionDelay: `${index * 0.1}s`
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'scale(1.02)';
                          e.currentTarget.style.borderColor = vehicle.color;
                          e.currentTarget.style.boxShadow = `0 0 20px ${vehicle.color}50`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = selectedVehicle?.id === vehicle.id ? 'scale(1.02)' : 'scale(1)';
                          e.currentTarget.style.borderColor = selectedVehicle?.id === vehicle.id ? vehicle.color : 'rgba(255, 255, 255, 0.2)';
                          e.currentTarget.style.boxShadow = selectedVehicle?.id === vehicle.id ? `0 0 20px ${vehicle.color}50` : 'none';
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
                          <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>{vehicle.name}</h4>
                          <div style={{
                            width: '12px',
                            height: '12px',
                            backgroundColor: vehicle.color,
                            borderRadius: '50%',
                            border: '2px solid rgba(255, 255, 255, 0.3)'
                          }}></div>
                        </div>
                        <div style={{ fontSize: '13px', color: '#94a3b8' }}>
                          <div>🔋 {vehicle.battery}</div>
                          <div>🏁 {vehicle.range}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Find Stations Button */}
              <div style={{ textAlign: 'center', marginTop: '30px' }}>
                <button
                  onClick={handleFindStations}
                  disabled={!selectedVehicle}
                  style={{
                    padding: '18px 40px',
                    background: selectedVehicle
                      ? 'linear-gradient(135deg, #00ff88, #00d4ff)'
                      : 'rgba(255, 255, 255, 0.1)',
                    color: selectedVehicle ? '#000' : '#666',
                    border: 'none',
                    borderRadius: '16px',
                    fontSize: '20px',
                    fontWeight: '700',
                    cursor: selectedVehicle ? 'pointer' : 'not-allowed',
                    transition: 'all 0.3s ease',
                    transform: 'scale(1)',
                    boxShadow: selectedVehicle ? '0 8px 30px rgba(0, 255, 136, 0.4)' : 'none',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}
                  onMouseEnter={(e) => {
                    if (selectedVehicle) {
                      e.currentTarget.style.transform = 'scale(1.05)';
                      e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 255, 136, 0.6)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedVehicle) {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 255, 136, 0.4)';
                    }
                  }}
                >
                  🔍 Find Stations
                </button>
              </div>

              <div style={{
                marginTop: '20px',
                padding: '16px',
                backgroundColor: 'rgba(0, 255, 136, 0.1)',
                border: '1px solid rgba(0, 255, 136, 0.3)',
                borderRadius: '12px'
              }}>
                <p style={{ margin: 0, fontSize: '14px', color: '#00ff88' }}>
                  💡 Select your vehicle to see personalized charging cost and time predictions
                </p>
              </div>
            </div>

            {/* Footer */}
            <div style={{
              textAlign: 'center',
              marginTop: '50px',
              paddingTop: '30px',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              opacity: isVisible ? 1 : 0,
              transition: 'all 0.8s ease-out 1s'
            }}>
              <p style={{ color: '#64748b', fontSize: '14px', margin: 0 }}>
                ⚡ CHARGE BUDDY - Your electric journey companion ⚡
              </p>
            </div>
          </div>
        </div>

        {/* Stations Slide */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: currentSlide === 'stations' ? '0' : isTransitioning ? '100%' : '100%',
          width: '100%',
          minHeight: '100%',
          transition: 'left 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          opacity: currentSlide === 'stations' && !isTransitioning ? 1 : isTransitioning ? 0.5 : 0,
          zIndex: currentSlide === 'stations' ? 2 : 1,
          overflow: 'auto'
        }} className="hide-scrollbar">
          <div style={{
            maxWidth: '900px',
            margin: '0 auto',
            position: 'relative',
            zIndex: 1,
            minHeight: 'calc(100vh - 80px)'
          }}>
            {/* Stations Header */}
            <div style={{
              textAlign: 'center',
              marginBottom: '40px',
              transform: currentSlide === 'stations' && !isTransitioning ? 'translateY(0)' : 'translateY(-30px)',
              opacity: currentSlide === 'stations' && !isTransitioning ? 1 : 0,
              transition: 'all 0.6s ease-out'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <button
                  onClick={handleBackToSelection}
                  style={{
                    position: 'absolute',
                    left: '0',
                    padding: '12px 16px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  ← Back
                </button>
                <h1 style={{
                  fontSize: '48px',
                  fontWeight: '800',
                  margin: '0',
                  background: 'linear-gradient(45deg, #00ff88, #00d4ff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  ⚡ Nearby Stations
                </h1>
              </div>

              <p style={{
                fontSize: '20px',
                color: '#b8c5d1',
                margin: '0',
                fontWeight: '300'
              }}>
                {selectedVehicle ? `Optimized for ${selectedVehicle.name}` : 'Charging stations near you'}
              </p>
            </div>

            {/* Charging Stations */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#fff',
              padding: '25px',
              borderRadius: '20px',
              transform: currentSlide === 'stations' && !isTransitioning ? 'translateY(0)' : 'translateY(30px)',
              opacity: currentSlide === 'stations' && !isTransitioning ? 1 : 0,
              transition: 'all 0.6s ease-out 0.3s',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
            }}>
              {[
                {
                  name: 'Reliance EV Charging Hub',
                  address: 'Bandra West, Mumbai',
                  distance: '0.5km',
                  cost: '₹8',
                  power: '50kW',
                  solar: true,
                  available: true,
                  color: '#00ff88'
                },
                {
                  name: 'Tata Power Charging Station',
                  address: 'Andheri East, Mumbai',
                  distance: '1.2km',
                  cost: '₹7',
                  power: '22kW',
                  solar: false,
                  available: true,
                  color: '#00d4ff'
                },
                {
                  name: 'ION Energy Fast Charge',
                  address: 'Worli, Mumbai',
                  distance: '2.1km',
                  cost: '₹9',
                  power: '150kW',
                  solar: true,
                  available: false,
                  color: '#ff6b6b'
                },
                {
                  name: 'ChargePoint EV Station',
                  address: 'Lower Parel, Mumbai',
                  distance: '1.8km',
                  cost: '₹6',
                  power: '11kW',
                  solar: false,
                  available: true,
                  color: '#ffd93d'
                }
              ].map((station, index) => (
                <div
                  key={station.name}
                  style={{
                    border: `1px solid rgba(255, 255, 255, 0.1)`,
                    borderRadius: '12px',
                    padding: '18px',
                    marginBottom: '16px',
                    backgroundColor: 'rgba(255, 255, 255, 0.02)',
                    opacity: cardAnimations[index] ? 1 : 0,
                    transform: cardAnimations[index] ? 'translateY(0)' : 'translateY(30px)',
                    transition: 'all 0.6s ease-out',
                    transitionDelay: `${0.5 + index * 0.15}s`
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        margin: '0 0 4px 0',
                        fontSize: '18px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        {station.name}
                        {station.solar && <span style={{ color: '#ffd93d' }}>🌞</span>}
                      </h3>
                      <p style={{ margin: '0', color: '#94a3b8', fontSize: '14px' }}>{station.address}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '16px', fontWeight: '600', color: station.color }}>{station.distance}</div>
                      <div style={{
                        fontSize: '12px',
                        color: station.available ? '#00ff88' : '#ff6b6b',
                        fontWeight: '500'
                      }}>
                        {station.available ? '● Available' : '● Busy'}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '18px' }}>
                    <div style={{
                      textAlign: 'center',
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      padding: '12px',
                      borderRadius: '8px',
                      border: `1px solid rgba(${station.color === '#00ff88' ? '0, 255, 136' : station.color === '#00d4ff' ? '0, 212, 255' : '255, 107, 107'}, 0.3)`
                    }}>
                      <div style={{ fontSize: '20px', fontWeight: 'bold', color: station.color }}>{station.cost}</div>
                      <div style={{ fontSize: '11px', color: '#94a3b8' }}>per kWh</div>
                    </div>
                    <div style={{
                      textAlign: 'center',
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      padding: '12px',
                      borderRadius: '8px',
                      border: `1px solid rgba(${station.color === '#00ff88' ? '0, 255, 136' : station.color === '#00d4ff' ? '0, 212, 255' : '255, 107, 107'}, 0.3)`
                    }}>
                      <div style={{ fontSize: '20px', fontWeight: 'bold', color: station.color }}>{station.power}</div>
                      <div style={{ fontSize: '11px', color: '#94a3b8' }}>power</div>
                    </div>
                  </div>

                  {/* Charging Predictions */}
                  {selectedVehicle && (
                    <div style={{
                      backgroundColor: 'rgba(0, 255, 136, 0.1)',
                      border: '1px solid rgba(0, 255, 136, 0.3)',
                      borderRadius: '8px',
                      padding: '12px',
                      marginBottom: '16px'
                    }}>
                      <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#00ff88', fontWeight: '600' }}>
                        📊 Charging Prediction for {selectedVehicle.name}
                      </h4>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', textAlign: 'center' }}>
                        <div>
                          <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#fff' }}>
                            {Math.round(parseFloat(selectedVehicle.battery.split(' ')[0]) * 0.8)} kWh
                          </div>
                          <div style={{ fontSize: '11px', color: '#94a3b8' }}>Energy</div>
                        </div>
                        <div>
                          <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#fff' }}>
                            ₹{Math.round(parseFloat(selectedVehicle.battery.split(' ')[0]) * 0.8 * parseFloat(station.cost.slice(1)))}
                          </div>
                          <div style={{ fontSize: '11px', color: '#94a3b8' }}>Cost</div>
                        </div>
                        <div>
                          <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#fff' }}>
                            {Math.round((parseFloat(selectedVehicle.battery.split(' ')[0]) * 0.8) / parseFloat(station.power) * 60)} min
                          </div>
                          <div style={{ fontSize: '11px', color: '#94a3b8' }}>Time</div>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => getDirections(station.name)}
                    style={{
                      width: '100%',
                      padding: '14px',
                      background: `linear-gradient(135deg, ${station.color}, ${station.color}dd)`,
                      color: 'white',
                      border: 'none',
                      borderRadius: '10px',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      transform: 'scale(1)',
                      boxShadow: `0 4px 15px ${station.color}50`
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.02)';
                      e.currentTarget.style.boxShadow = `0 8px 25px ${station.color}70`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = `0 4px 15px ${station.color}50`;
                    }}
                  >
                    🚗 Get Directions
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </div>
  );
}

export default App;