/**
 * Pet service location utilities
 */

export interface LocationService {
    name: string;
    type: 'veterinarian' | 'pet-store' | 'groomer' | 'park' | 'emergency-vet';
    address: string;
    phone?: string;
    rating?: number;
    hours?: string;
    website?: string;
}

export class PetServiceLocator {
    /**
     * Get user's current location
     */
    static async getCurrentLocation(): Promise<GeolocationPosition | null> {
        return new Promise((resolve) => {
            if (!navigator.geolocation) {
                resolve(null);
                return;
            }

            navigator.geolocation.getCurrentPosition(
                (position) => resolve(position),
                () => resolve(null),
                { timeout: 10000 }
            );
        });
    }

    /**
     * Generate Google Maps search URLs for pet services
     */
    static generateSearchUrls(userLocation?: GeolocationPosition) {
        const baseUrl = 'https://www.google.com/maps/search/';
        const coords = userLocation
            ? `/@${userLocation.coords.latitude},${userLocation.coords.longitude},15z`
            : '';

        return {
            veterinarians: `${baseUrl}veterinarian+near+me${coords}`,
            emergencyVets: `${baseUrl}emergency+veterinarian+near+me${coords}`,
            petStores: `${baseUrl}pet+store+near+me${coords}`,
            groomers: `${baseUrl}pet+groomer+near+me${coords}`,
            dogParks: `${baseUrl}dog+park+near+me${coords}`,
            petFriendlyPlaces: `${baseUrl}pet+friendly+restaurants+near+me${coords}`,
        };
    }

    /**
     * Create a prompt for finding nearby services
     */
    static createLocationPrompt(serviceType: string, userLocation?: GeolocationPosition): string {
        const locationText = userLocation
            ? `at coordinates ${userLocation.coords.latitude}, ${userLocation.coords.longitude}`
            : 'near my location';

        const prompts = {
            veterinarians: `🏥 Can you help me find veterinarians ${locationText}? Please provide recommendations and what to look for in a good vet.`,
            'emergency-vets': `🚨 I need emergency veterinary services ${locationText}. This is urgent - where can I take my pet?`,
            'pet-stores': `🛍️ Where can I find pet stores ${locationText}? I need supplies for my pet.`,
            groomers: `✂️ Help me find pet groomers ${locationText}. What should I look for in a good groomer?`,
            parks: `🏞️ Where are the best dog parks and pet-friendly outdoor spaces ${locationText}?`,
            'pet-friendly': `🍽️ Can you recommend pet-friendly restaurants and places ${locationText} where I can bring my pet?`,
        };

        return prompts[serviceType as keyof typeof prompts] ||
            `📍 Help me find pet-related services ${locationText}.`;
    }
}

/**
 * Emergency contact information
 */
export const emergencyContacts = {
    poisonControl: {
        name: 'ASPCA Animal Poison Control Center',
        phone: '(888) 426-4435',
        available: '24/7',
        website: 'https://www.aspca.org/pet-care/animal-poison-control',
    },
    petEmergency: {
        name: 'Pet Emergency Information',
        description: 'Call your local emergency vet or 24-hour animal hospital',
        tip: 'Keep your emergency vet number saved in your phone',
    },
};
