const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seeding de la base de datos...');

  try {
    // Limpiar datos existentes en orden inverso de dependencias
    console.log('🧹 Limpiando datos existentes...');
    await prisma.auditLog.deleteMany();
    await prisma.photoAccess.deleteMany();
    await prisma.purchaseItem.deleteMany();
    await prisma.purchase.deleteMany();
    await prisma.availability.deleteMany();
    await prisma.booking.deleteMany();
    await prisma.therapistSchedule.deleteMany();
    await prisma.therapist.deleteMany();
    await prisma.userPreferences.deleteMany();
    await prisma.user.deleteMany();
    await prisma.service.deleteMany();
    await prisma.photo.deleteMany();
    await prisma.location.deleteMany();
    await prisma.coupon.deleteMany();

    // Crear ubicaciones
    console.log('📍 Creando ubicaciones...');
    const locations = await prisma.location.createMany({
      data: [
        {
          id: 'loc-1',
          name: 'SpaZen Centro',
          address: 'Carrera 13 #85-32',
          city: 'Bogotá',
          phone: '+57 1 234 5678',
          latitude: 4.6097,
          longitude: -74.0817,
          isActive: true
        },
        {
          id: 'loc-2',
          name: 'SpaZen Zona Rosa',
          address: 'Calle 82 #11-45',
          city: 'Bogotá',
          phone: '+57 1 234 5679',
          latitude: 4.6643,
          longitude: -74.0621,
          isActive: true
        }
      ]
    });

    // Crear usuarios con contraseñas hasheadas
    console.log('👥 Creando usuarios...');
    const hashedPassword = await bcrypt.hash('password123', 12);
    
    const adminUser = await prisma.user.create({
      data: {
        id: 'user-admin',
        name: 'Administrador SpaZen',
        email: 'admin@spazen.co',
        password: hashedPassword,
        role: 'ADMIN',
        phone: '+57 300 123 4567',
        isActive: true,
        preferences: {
          create: {
            theme: 'light',
            language: 'es',
            timezone: 'America/Bogota',
            emailNotif: true,
            pushNotif: true,
            smsNotif: false
          }
        }
      }
    });

    const therapistUser1 = await prisma.user.create({
      data: {
        id: 'user-therapist-1',
        name: 'María González',
        email: 'maria@spazen.co',
        password: hashedPassword,
        role: 'THERAPIST',
        phone: '+57 300 234 5678',
        avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
        isActive: true,
        preferences: {
          create: {
            theme: 'light',
            language: 'es',
            timezone: 'America/Bogota'
          }
        }
      }
    });

    const therapistUser2 = await prisma.user.create({
      data: {
        id: 'user-therapist-2',
        name: 'Carlos Rodríguez',
        email: 'carlos@spazen.co',
        password: hashedPassword,
        role: 'THERAPIST',
        phone: '+57 300 345 6789',
        avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
        isActive: true,
        preferences: {
          create: {
            theme: 'dark',
            language: 'es',
            timezone: 'America/Bogota'
          }
        }
      }
    });

    const clientUser1 = await prisma.user.create({
      data: {
        id: 'user-client-1',
        name: 'Ana Martínez',
        email: 'ana@example.com',
        password: hashedPassword,
        role: 'CLIENT',
        phone: '+57 300 456 7890',
        isActive: true,
        preferences: {
          create: {
            theme: 'light',
            language: 'es',
            timezone: 'America/Bogota',
            emailNotif: true,
            pushNotif: true
          }
        }
      }
    });

    const clientUser2 = await prisma.user.create({
      data: {
        id: 'user-client-2',
        name: 'Luis Pérez',
        email: 'luis@example.com',
        password: hashedPassword,
        role: 'CLIENT',
        phone: '+57 300 567 8901',
        isActive: true,
        preferences: {
          create: {
            theme: 'light',
            language: 'es',
            timezone: 'America/Bogota'
          }
        }
      }
    });

    // Crear información de terapeutas
    console.log('💆‍♀️ Creando perfiles de terapeutas...');
    const therapist1 = await prisma.therapist.create({
      data: {
        id: 'therapist-1',
        userId: therapistUser1.id,
        bio: 'Especialista en masaje terapéutico con más de 8 años de experiencia. Certificada en técnicas de relajación profunda y aromaterapia.',
        specialties: ['Masaje Relajante', 'Aromaterapia', 'Reflexología'],
        locations: ['loc-1', 'loc-2'],
        isActive: true
      }
    });

    const therapist2 = await prisma.therapist.create({
      data: {
        id: 'therapist-2',
        userId: therapistUser2.id,
        bio: 'Terapeuta especializado en masajes deportivos y recuperación muscular. Experiencia trabajando con atletas profesionales.',
        specialties: ['Masaje Deportivo', 'Terapia de Piedras Calientes', 'Masaje de Tejido Profundo'],
        locations: ['loc-1'],
        isActive: true
      }
    });

    // Crear horarios para terapeutas
    console.log('⏰ Creando horarios de terapeutas...');
    const schedules = [];
    
    // Horarios para María (lunes a viernes 8:00-17:00)
    for (let day = 1; day <= 5; day++) {
      for (let hour = 8; hour < 17; hour++) {
        schedules.push({
          therapistId: therapist1.id,
          dayOfWeek: day,
          startTime: `${hour.toString().padStart(2, '0')}:00`,
          endTime: `${(hour + 1).toString().padStart(2, '0')}:00`,
          isActive: true
        });
      }
    }

    // Horarios para Carlos (martes a sábado 9:00-18:00)
    for (let day = 2; day <= 6; day++) {
      for (let hour = 9; hour < 18; hour++) {
        schedules.push({
          therapistId: therapist2.id,
          dayOfWeek: day === 6 ? 0 : day, // Sábado = 0
          startTime: `${hour.toString().padStart(2, '0')}:00`,
          endTime: `${(hour + 1).toString().padStart(2, '0')}:00`,
          isActive: true
        });
      }
    }

    await prisma.therapistSchedule.createMany({
      data: schedules
    });

    // Crear servicios
    console.log('💅 Creando servicios...');
    const services = await Promise.all([
      prisma.service.create({
        data: {
          id: 'service-1',
          name: 'Masaje Relajante',
          slug: 'masaje-relajante',
          description: 'Masaje corporal completo para relajación profunda. Técnicas suaves que liberan tensiones y proporcionan bienestar.',
          durationMin: 60,
          price: 120000,
          currency: 'COP',
          category: 'Masajes',
          images: [
            'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800',
            'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800'
          ],
          benefits: [
            'Reduce el estrés y la ansiedad',
            'Mejora la circulación sanguínea',
            'Alivia tensiones musculares',
            'Promueve el sueño reparador'
          ],
          contraindications: 'No recomendado durante embarazo sin consulta médica. Evitar en caso de lesiones recientes.',
          isActive: true
        }
      }),
      prisma.service.create({
        data: {
          id: 'service-2',
          name: 'Masaje Deportivo',
          slug: 'masaje-deportivo',
          description: 'Masaje especializado para atletas y personas activas. Enfocado en prevención de lesiones y recuperación muscular.',
          durationMin: 90,
          price: 180000,
          currency: 'COP',
          category: 'Masajes',
          images: [
            'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800'
          ],
          benefits: [
            'Acelera la recuperación muscular',
            'Previene lesiones deportivas',
            'Mejora el rendimiento atlético',
            'Reduce la inflamación'
          ],
          contraindications: 'No aplicar sobre lesiones agudas o fracturas.',
          isActive: true
        }
      }),
      prisma.service.create({
        data: {
          id: 'service-3',
          name: 'Aromaterapia',
          slug: 'aromaterapia',
          description: 'Sesión de relajación con aceites esenciales terapéuticos. Combina masaje suave con beneficios aromáticos.',
          durationMin: 75,
          price: 150000,
          currency: 'COP',
          category: 'Terapias',
          images: [
            'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800'
          ],
          benefits: [
            'Equilibra las emociones',
            'Mejora el estado de ánimo',
            'Reduce el estrés mental',
            'Purifica la mente'
          ],
          isActive: true
        }
      }),
      prisma.service.create({
        data: {
          id: 'service-4',
          name: 'Reflexología',
          slug: 'reflexologia',
          description: 'Técnica terapéutica que trabaja puntos específicos en pies y manos para equilibrar el cuerpo.',
          durationMin: 45,
          price: 90000,
          currency: 'COP',
          category: 'Terapias',
          images: [
            'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800'
          ],
          benefits: [
            'Estimula la circulación',
            'Equilibra los sistemas corporales',
            'Reduce dolores de cabeza',
            'Mejora la digestión'
          ],
          isActive: true
        }
      }),
      prisma.service.create({
        data: {
          id: 'service-5',
          name: 'Terapia de Piedras Calientes',
          slug: 'piedras-calientes',
          description: 'Masaje con piedras volcánicas calientes que penetran profundamente en los músculos para máxima relajación.',
          durationMin: 90,
          price: 200000,
          currency: 'COP',
          category: 'Terapias Premium',
          images: [
            'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800'
          ],
          benefits: [
            'Relajación muscular profunda',
            'Mejora la flexibilidad',
            'Estimula la circulación',
            'Reduce la tensión crónica'
          ],
          contraindications: 'No recomendado para personas con problemas circulatorios graves.',
          isActive: true
        }
      })
    ]);

    // Crear fotos de galería
    console.log('📸 Creando galería de fotos...');
    const photos = await Promise.all([
      prisma.photo.create({
        data: {
          id: 'photo-1',
          title: 'Sala de Masajes Premium',
          description: 'Nuestra sala principal de masajes con ambiente relajante y vista panorámica.',
          categories: ['Instalaciones', 'Salas de Masaje'],
          tags: ['premium', 'relajante', 'vista'],
          thumbnailUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=300&h=300&fit=crop',
          watermarkedUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=600&fit=crop',
          fullUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&h=1080&fit=crop',
          price: 15000,
          currency: 'COP',
          width: 1920,
          height: 1080,
          fileSize: 2048000,
          format: 'JPEG',
          photographer: 'SpaZen Team',
          location: 'SpaZen Centro',
          isActive: true
        }
      }),
      prisma.photo.create({
        data: {
          id: 'photo-2',
          title: 'Área de Relajación',
          description: 'Espacio tranquilo para relajarse antes y después de los tratamientos.',
          categories: ['Instalaciones', 'Área de Descanso'],
          tags: ['relajación', 'cómodo', 'tranquilo'],
          thumbnailUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
          watermarkedUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
          fullUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop',
          price: 10000,
          currency: 'COP',
          width: 1920,
          height: 1080,
          fileSize: 1536000,
          format: 'JPEG',
          photographer: 'SpaZen Team',
          location: 'SpaZen Centro',
          isActive: true
        }
      }),
      prisma.photo.create({
        data: {
          id: 'photo-3',
          title: 'Productos de Aromaterapia',
          description: 'Selección de aceites esenciales premium utilizados en nuestros tratamientos.',
          categories: ['Productos', 'Aromaterapia'],
          tags: ['aceites', 'esenciales', 'natural'],
          thumbnailUrl: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=300&h=300&fit=crop',
          watermarkedUrl: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&h=600&fit=crop',
          fullUrl: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1920&h=1080&fit=crop',
          price: 12000,
          currency: 'COP',
          width: 1920,
          height: 1080,
          fileSize: 1792000,
          format: 'JPEG',
          photographer: 'SpaZen Team',
          isActive: true
        }
      })
    ]);

    // Crear cupones de descuento
    console.log('🎟️ Creando cupones de descuento...');
    await prisma.coupon.createMany({
      data: [
        {
          id: 'coupon-1',
          code: 'BIENVENIDO20',
          type: 'PERCENTAGE',
          value: 20,
          minimumAmount: 50000,
          maxUses: 100,
          currentUses: 0,
          isActive: true,
          expiresAt: new Date('2025-12-31')
        },
        {
          id: 'coupon-2',
          code: 'PRIMERAVEZ',
          type: 'FIXED',
          value: 30000,
          minimumAmount: 100000,
          maxUses: 50,
          currentUses: 0,
          isActive: true,
          expiresAt: new Date('2025-06-30')
        }
      ]
    });

    // Crear reservas de ejemplo
    console.log('📅 Creando reservas de ejemplo...');
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(now.getDate() + 1);
    tomorrow.setHours(10, 0, 0, 0);

    const nextWeek = new Date(now);
    nextWeek.setDate(now.getDate() + 7);
    nextWeek.setHours(14, 0, 0, 0);

    await prisma.booking.createMany({
      data: [
        {
          id: 'booking-1',
          userId: clientUser1.id,
          therapistId: therapist1.id,
          serviceId: services[0].id, // Masaje Relajante
          locationId: 'loc-1',
          startTime: tomorrow,
          endTime: new Date(tomorrow.getTime() + 60 * 60 * 1000), // +1 hora
          status: 'SCHEDULED',
          notes: 'Primera visita, enfocar en cuello y hombros'
        },
        {
          id: 'booking-2',
          userId: clientUser2.id,
          therapistId: therapist2.id,
          serviceId: services[1].id, // Masaje Deportivo
          locationId: 'loc-1',
          startTime: nextWeek,
          endTime: new Date(nextWeek.getTime() + 90 * 60 * 1000), // +1.5 horas
          status: 'CONFIRMED',
          notes: 'Atleta corredor, concentrarse en piernas'
        }
      ]
    });

    // Crear compras de ejemplo
    console.log('💳 Creando compras de ejemplo...');
    const purchase1 = await prisma.purchase.create({
      data: {
        id: 'purchase-1',
        userId: clientUser1.id,
        subtotal: 150000,
        taxes: 0,
        discount: 30000, // Cupón PRIMERAVEZ
        total: 120000,
        currency: 'COP',
        status: 'SUCCEEDED',
        paymentMethod: 'credit_card',
        paymentId: 'pay_123456789',
        couponCode: 'PRIMERAVEZ'
      }
    });

    await prisma.purchaseItem.create({
      data: {
        id: 'purchase-item-1',
        purchaseId: purchase1.id,
        itemType: 'SERVICE',
        serviceId: services[0].id,
        name: 'Masaje Relajante',
        quantity: 1,
        unitPrice: 120000,
        total: 120000
      }
    });

    // Otorgar acceso a fotos compradas
    await prisma.photoAccess.create({
      data: {
        id: 'photo-access-1',
        userId: clientUser1.id,
        photoId: photos[0].id,
        purchaseId: purchase1.id,
        grantedAt: new Date(),
        expiresAt: null // Acceso permanente
      }
    });

    // Crear disponibilidad para los próximos 30 días
    console.log('📋 Creando disponibilidad de terapeutas...');
    const availabilities = [];
    
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      const dayOfWeek = date.getDay();
      
      // Disponibilidad para María (lunes a viernes)
      if (dayOfWeek >= 1 && dayOfWeek <= 5) {
        for (let hour = 8; hour < 17; hour++) {
          availabilities.push({
            therapistId: therapist1.id,
            date: date,
            startTime: `${hour.toString().padStart(2, '0')}:00`,
            endTime: `${(hour + 1).toString().padStart(2, '0')}:00`,
            isBooked: false
          });
        }
      }
      
      // Disponibilidad para Carlos (martes a sábado)
      if ((dayOfWeek >= 2 && dayOfWeek <= 6) || dayOfWeek === 0) {
        for (let hour = 9; hour < 18; hour++) {
          availabilities.push({
            therapistId: therapist2.id,
            date: date,
            startTime: `${hour.toString().padStart(2, '0')}:00`,
            endTime: `${(hour + 1).toString().padStart(2, '0')}:00`,
            isBooked: false
          });
        }
      }
    }

    await prisma.availability.createMany({
      data: availabilities
    });

    // Crear logs de auditoría de ejemplo
    console.log('📊 Creando logs de auditoría...');
    await prisma.auditLog.createMany({
      data: [
        {
          userId: adminUser.id,
          action: 'CREATE',
          resource: 'SERVICE',
          resourceId: services[0].id,
          details: { name: 'Masaje Relajante', price: 120000 },
          ip: '192.168.1.100',
          userAgent: 'Mozilla/5.0 (Admin Dashboard)',
          timestamp: new Date()
        },
        {
          userId: clientUser1.id,
          action: 'CREATE',
          resource: 'BOOKING',
          resourceId: 'booking-1',
          details: { service: 'Masaje Relajante', therapist: 'María González' },
          ip: '192.168.1.200',
          userAgent: 'SpaZen Mobile App',
          timestamp: new Date()
        }
      ]
    });

    console.log('✅ Seeding completado exitosamente!');
    console.log('\n📊 Resumen de datos creados:');
    console.log(`👥 Usuarios: ${await prisma.user.count()}`);
    console.log(`💆‍♀️ Terapeutas: ${await prisma.therapist.count()}`);
    console.log(`💅 Servicios: ${await prisma.service.count()}`);
    console.log(`📸 Fotos: ${await prisma.photo.count()}`);
    console.log(`📍 Ubicaciones: ${await prisma.location.count()}`);
    console.log(`📅 Reservas: ${await prisma.booking.count()}`);
    console.log(`💳 Compras: ${await prisma.purchase.count()}`);
    console.log(`🎟️ Cupones: ${await prisma.coupon.count()}`);
    console.log(`⏰ Horarios: ${await prisma.therapistSchedule.count()}`);
    console.log(`📋 Disponibilidad: ${await prisma.availability.count()}`);

    console.log('\n🔑 Credenciales de acceso:');
    console.log('Admin: admin@spazen.co / password123');
    console.log('Terapeuta 1: maria@spazen.co / password123');
    console.log('Terapeuta 2: carlos@spazen.co / password123');
    console.log('Cliente 1: ana@example.com / password123');
    console.log('Cliente 2: luis@example.com / password123');

  } catch (error) {
    console.error('❌ Error durante el seeding:', error);
    throw error;
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });