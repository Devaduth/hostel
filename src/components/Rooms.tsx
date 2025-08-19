import React, { useEffect, useRef, useState } from 'react';
import { Bed, Users, Wifi, Coffee, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const Rooms: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentRoom, setCurrentRoom] = useState(0);

  const rooms = [
    {
      id: 1,
      name: 'Deluxe Dorm',
      price: 35,
      capacity: 4,
      image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Free WiFi', 'Individual Reading Lights', 'Power Outlets', 'Lockers'],
      rating: 4.8,
      description: 'Spacious 4-bed dorm with modern amenities and privacy curtains'
    },
    {
      id: 2,
      name: 'Private Double',
      price: 89,
      capacity: 2,
      image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Private Bathroom', 'City View', 'Mini Fridge', 'Work Desk'],
      rating: 4.9,
      description: 'Comfortable private room perfect for couples or solo travelers'
    },
    {
      id: 3,
      name: 'Luxury Suite',
      price: 149,
      capacity: 2,
      image: 'https://images.pexels.com/photos/271619/pexels-photo-271619.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Panoramic Views', 'Kitchenette', 'Living Area', 'Premium Bedding'],
      rating: 5.0,
      description: 'Premium suite with stunning views and high-end amenities'
    },
    {
      id: 4,
      name: 'Economy Dorm',
      price: 25,
      capacity: 8,
      image: 'https://images.pexels.com/photos/271643/pexels-photo-271643.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Shared Bathroom', 'Lockers', 'Common Area Access', 'Free WiFi'],
      rating: 4.6,
      description: 'Budget-friendly option with all essential amenities'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.rooms-title',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%'
          }
        }
      );

      gsap.fromTo('.room-card',
        { y: 80, opacity: 0, rotateY: 15 },
        {
          y: 0,
          opacity: 1,
          rotateY: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nextRoom = () => {
    setCurrentRoom((prev) => (prev + 1) % rooms.length);
  };

  const prevRoom = () => {
    setCurrentRoom((prev) => (prev - 1 + rooms.length) % rooms.length);
  };

  return (
    <section id="rooms" ref={sectionRef} className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="rooms-title text-5xl font-bold mb-6">
            Choose Your
            <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Perfect Stay
            </span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            From budget-friendly dorms to luxury suites, we have the perfect accommodation for every traveler
          </p>
        </div>

        {/* Room Carousel */}
        <div className="relative max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room, index) => {
              return (
                <div
                  key={room.id}
                  className="room-card transition-all duration-500 transform hover:scale-105"
                >
                  <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-3xl border border-white/20 overflow-hidden shadow-2xl hover:shadow-purple-500/10 transition-all duration-300">
                    {/* Room Image */}
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={room.image} 
                        alt={room.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-white text-sm font-semibold">{room.rating}</span>
                      </div>
                      <div className="absolute bottom-4 left-4 text-white">
                        <div className="flex items-center space-x-2 mb-2">
                          <Users className="w-4 h-4" />
                          <span className="text-sm">Up to {room.capacity} guests</span>
                        </div>
                      </div>
                    </div>

                    {/* Room Content */}
                    <div className="p-6 space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-2xl font-bold text-white mb-2">{room.name}</h3>
                          <p className="text-white/60 text-sm">{room.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-white">${room.price}</div>
                          <div className="text-white/60 text-sm">per night</div>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="grid grid-cols-2 gap-2">
                        {room.features.slice(0, 4).map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2 text-white/70 text-sm">
                            <div className="w-2 h-2 bg-purple-400 rounded-full" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* CTA Button */}
                      <button 
                        className="w-full py-3 rounded-xl font-semibold transition-all duration-300 bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg hover:shadow-purple-500/25 transform hover:scale-105"
                      >
                        Book Room
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {rooms.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentRoom(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentRoom 
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500' 
                    : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};