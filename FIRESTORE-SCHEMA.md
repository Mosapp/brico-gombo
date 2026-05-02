# 📦 Structure Firestore — Brico Gombo

## Collections recommandées

```
Firestore Database
├── users
│   └── {userId}
│       ├── email: string
│       ├── name: string
│       ├── phone: string
│       ├── avatar: string (URL)
│       ├── accountType: "client" | "artisan"
│       ├── location: { latitude, longitude, city }
│       ├── createdAt: timestamp
│       └── updatedAt: timestamp
│
├── artisans
│   └── {artisanId}
│       ├── userId: string (référence à l'artisan)
│       ├── name: string
│       ├── specialty: string ("plombier", "électricien", etc.)
│       ├── bio: string
│       ├── phone: string
│       ├── email: string
│       ├── avatar: string (URL)
│       ├── portfolio: array [url1, url2, ...]
│       ├── location: { latitude, longitude, city }
│       ├── rating: number (0-5)
│       ├── reviewCount: number
│       ├── verified: boolean
│       ├── yearsExperience: number
│       ├── hourlyRate: number
│       ├── availability: array ["lun", "mar", "mer", ...]
│       ├── createdAt: timestamp
│       └── updatedAt: timestamp
│
├── requests
│   └── {requestId}
│       ├── userId: string (client)
│       ├── artisanId: string (artisan assigné, optionnel)
│       ├── title: string ("Fuite d'eau", etc.)
│       ├── description: string
│       ├── specialty: string
│       ├── location: { latitude, longitude, city, address }
│       ├── photos: array [url1, url2, ...]
│       ├── budget: number (optionnel)
│       ├── urgency: "low" | "medium" | "high"
│       ├── status: "open" | "assigned" | "in-progress" | "completed" | "cancelled"
│       ├── createdAt: timestamp
│       ├── updatedAt: timestamp
│       └── completedAt: timestamp (optionnel)
│
├── messages
│   └── {messageId}
│       ├── requestId: string
│       ├── senderId: string
│       ├── recipientId: string
│       ├── message: string
│       ├── attachments: array [url1, url2, ...]
│       ├── read: boolean
│       ├── createdAt: timestamp
│       └── updatedAt: timestamp
│
├── reviews
│   └── {reviewId}
│       ├── artisanId: string
│       ├── clientId: string
│       ├── requestId: string
│       ├── rating: number (1-5)
│       ├── comment: string
│       ├── photos: array [url1, url2, ...]
│       ├── createdAt: timestamp
│       └── updatedAt: timestamp
│
└── notifications
    └── {notificationId}
        ├── userId: string
        ├── title: string
        ├── message: string
        ├── type: "message" | "request" | "review" | "system"
        ├── relatedId: string (requestId, messageId, etc.)
        ├── read: boolean
        ├── createdAt: timestamp
        └── expiresAt: timestamp (auto-suppression)
```

---

## Exemples de documents

### Document User (Client)
```json
{
  "email": "victor@example.com",
  "name": "Victor Dupont",
  "phone": "+225 07 12 34 56",
  "avatar": "https://storage.googleapis.com/.../avatar.jpg",
  "accountType": "client",
  "location": {
    "latitude": 5.3364,
    "longitude": -4.0125,
    "city": "Abidjan"
  },
  "createdAt": "2025-01-15T10:30:00Z",
  "updatedAt": "2025-01-15T10:30:00Z"
}
```

### Document Artisan
```json
{
  "userId": "artisan_uid_123",
  "name": "Kouadio Électricité",
  "specialty": "électricien",
  "bio": "20 ans d'expérience en électricité générale et domotique",
  "phone": "+225 07 98 76 54",
  "email": "kouadio@example.com",
  "avatar": "https://storage.googleapis.com/.../avatar.jpg",
  "portfolio": [
    "https://storage.googleapis.com/.../before1.jpg",
    "https://storage.googleapis.com/.../after1.jpg"
  ],
  "location": {
    "latitude": 5.3364,
    "longitude": -4.0125,
    "city": "Abidjan"
  },
  "rating": 4.8,
  "reviewCount": 45,
  "verified": true,
  "yearsExperience": 20,
  "hourlyRate": 15000,
  "availability": ["lun", "mar", "mer", "jeu", "ven", "sam"],
  "createdAt": "2024-06-20T14:22:00Z",
  "updatedAt": "2025-01-10T09:15:00Z"
}
```

### Document Request
```json
{
  "userId": "client_uid_456",
  "artisanId": "artisan_uid_123",
  "title": "Installation climatisation",
  "description": "Besoin d'installation d'une clim 2 CV dans mon salon",
  "specialty": "électricien",
  "location": {
    "latitude": 5.3456,
    "longitude": -4.0234,
    "city": "Abidjan",
    "address": "Rue de la Paix, Zone 4C"
  },
  "photos": ["https://storage.googleapis.com/.../room.jpg"],
  "budget": 500000,
  "urgency": "high",
  "status": "in-progress",
  "createdAt": "2025-01-14T16:45:00Z",
  "updatedAt": "2025-01-15T09:20:00Z",
  "completedAt": null
}
```

### Document Review
```json
{
  "artisanId": "artisan_uid_123",
  "clientId": "client_uid_456",
  "requestId": "request_789",
  "rating": 5,
  "comment": "Travail excellent, très professionnel. Recommandé !",
  "photos": ["https://storage.googleapis.com/.../result.jpg"],
  "createdAt": "2025-01-16T10:00:00Z",
  "updatedAt": "2025-01-16T10:00:00Z"
}
```

---

## Requêtes Firestore courantes

```javascript
// Artisans dans une ville
const artisans = await getCollection('artisans', [
    { field: 'location.city', operator: '==', value: 'Abidjan' },
    { field: 'verified', operator: '==', value: true }
]);

// Demandes ouvertes d'un client
const myRequests = await getCollection('requests', [
    { field: 'userId', operator: '==', value: currentUserId },
    { field: 'status', operator: '==', value: 'open' }
]);

// Avis d'un artisan (meilleur d'abord)
const reviews = await getCollection('reviews', [
    { field: 'artisanId', operator: '==', value: artisanId }
]);
```

---

## ✅ Conseils

- 🔐 Toujours filtrer par `userId` ou `artisanId` dans les Security Rules
- 📍 Créer des index sur les champs courants (`specialty`, `location.city`, `status`)
- 🗑️ Archiver les demandes complètes au lieu de les supprimer
- ⏰ Ajouter des `TTL (Time-To-Live)` pour les notifications anciennes
- 🔔 Créer des collections dédiées pour les notifications (délai de réponse réduit)
