import { LitElement, css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { PetServiceLocator } from '../pet-service-locator.js';

export interface PetProfile {
    name: string;
    species: 'dog' | 'cat' | 'bird' | 'fish' | 'rabbit' | 'hamster' | 'other';
    breed?: string;
    age?: number;
    weight?: number;
    allergies?: string[];
    medications?: string[];
}

/**
 * Pet Care Tools component that provides quick access to pet care utilities
 * @element pet-care-tools
 */
@customElement('pet-care-tools')
export class PetCareTools extends LitElement {
    @property({ type: Object }) petProfile: PetProfile | null = null;
    @state() protected showPetProfile = false;
    @state() protected selectedTool = '';

    private quickActions = [
        {
            id: 'feeding',
            icon: '🍽️',
            title: 'Feeding Schedule',
            description: 'Get feeding recommendations'
        },
        {
            id: 'health',
            icon: '🏥',
            title: 'Health Check',
            description: 'Symptoms and health advice'
        },
        {
            id: 'training',
            icon: '🎾',
            title: 'Training Tips',
            description: 'Behavior and training help'
        },
        {
            id: 'grooming',
            icon: '✂️',
            title: 'Grooming Guide',
            description: 'Grooming schedules and tips'
        },
        {
            id: 'emergency',
            icon: '🚨',
            title: 'Emergency Help',
            description: 'Urgent pet care guidance'
        },
        {
            id: 'nearby',
            icon: '📍',
            title: 'Find Services',
            description: 'Vets, stores, parks nearby'
        }
    ];

    static override styles = css`
    :host {
      display: block;
      background: linear-gradient(135deg, #FFF8DC 0%, #F5DEB3 100%);
      border-radius: var(--azc-border-radius, 16px);
      padding: 1rem;
      margin: 1rem 0;
    }

    .tools-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1rem;
    }

    .tools-title {
      font-size: 1.2rem;
      font-weight: bold;
      color: var(--azc-primary, #8B5A3C);
    }

    .pet-profile-btn {
      background: var(--azc-secondary, #F4A460);
      border: none;
      border-radius: 20px;
      padding: 0.5rem 1rem;
      cursor: pointer;
      font-size: 0.9rem;
      transition: all 0.3s ease;
    }

    .pet-profile-btn:hover {
      background: var(--azc-primary, #8B5A3C);
      color: white;
    }

    .quick-actions {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 0.75rem;
    }

    .action-card {
      background: white;
      border: 2px solid transparent;
      border-radius: 12px;
      padding: 1rem;
      text-align: center;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .action-card:hover {
      border-color: var(--azc-accent, #FF6B6B);
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }

    .action-icon {
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }

    .action-title {
      font-weight: bold;
      color: var(--azc-primary, #8B5A3C);
      margin-bottom: 0.25rem;
    }

    .action-description {
      font-size: 0.8rem;
      color: #666;
    }

    .pet-profile-form {
      background: white;
      border-radius: 12px;
      padding: 1rem;
      margin-top: 1rem;
      border: 2px solid var(--azc-secondary, #F4A460);
    }

    .form-row {
      display: flex;
      gap: 1rem;
      margin-bottom: 0.75rem;
    }

    .form-group {
      flex: 1;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.25rem;
      font-weight: bold;
      color: var(--azc-primary, #8B5A3C);
    }

    .form-group input,
    .form-group select {
      width: 100%;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 6px;
      box-sizing: border-box;
    }

    .save-profile-btn {
      background: var(--azc-accent, #FF6B6B);
      color: white;
      border: none;
      border-radius: 20px;
      padding: 0.5rem 1.5rem;
      cursor: pointer;
      font-weight: bold;
    }
  `;

    private async handleActionClick(actionId: string) {
        this.selectedTool = actionId;

        let prompt = this.generatePromptForTool(actionId);

        // For location-based services, try to get user location
        if (actionId === 'nearby') {
            const location = await PetServiceLocator.getCurrentLocation();
            prompt = PetServiceLocator.createLocationPrompt('veterinarians', location || undefined);

            // Also open Google Maps in a new tab for immediate help
            const searchUrls = PetServiceLocator.generateSearchUrls(location || undefined);
            window.open(searchUrls.veterinarians, '_blank');
        }

        const event = new CustomEvent('toolSelected', {
            detail: {
                tool: actionId,
                petProfile: this.petProfile,
                prompt
            },
            bubbles: true,
        });
        this.dispatchEvent(event);
    }

    private generatePromptForTool(toolId: string): string {
        const petInfo = this.petProfile
            ? `My ${this.petProfile.species} named ${this.petProfile.name}${this.petProfile.breed ? ` (${this.petProfile.breed})` : ''}${this.petProfile.age ? `, ${this.petProfile.age} years old` : ''}`
            : 'my pet';

        const prompts = {
            feeding: `🍽️ What should I feed ${petInfo}? Please provide feeding schedule and portion recommendations.`,
            health: `🏥 I'm concerned about ${petInfo}'s health. Can you help me assess symptoms and provide health guidance?`,
            training: `🎾 I need training tips for ${petInfo}. Help me with behavior and obedience training.`,
            grooming: `✂️ How should I groom ${petInfo}? Please provide grooming schedule and techniques.`,
            emergency: `🚨 This is about ${petInfo} - I need emergency pet care guidance. What should I do?`,
            nearby: `📍 Can you help me find veterinarians, pet stores, and pet-friendly places near my location for ${petInfo}?`
        };

        return prompts[toolId as keyof typeof prompts] || `Help me with ${petInfo}`;
    }

    private togglePetProfile() {
        this.showPetProfile = !this.showPetProfile;
    }

    private savePetProfile() {
        const form = this.shadowRoot?.querySelector('.pet-profile-form') as HTMLFormElement;
        if (!form) return;

        const formData = new FormData(form);
        const profile: PetProfile = {
            name: formData.get('name') as string,
            species: formData.get('species') as PetProfile['species'],
            breed: formData.get('breed') as string || undefined,
            age: formData.get('age') ? Number(formData.get('age')) : undefined,
            weight: formData.get('weight') ? Number(formData.get('weight')) : undefined,
        };

        this.petProfile = profile;
        localStorage.setItem('petProfile', JSON.stringify(profile));
        this.showPetProfile = false;

        const event = new CustomEvent('petProfileUpdated', {
            detail: { profile },
            bubbles: true,
        });
        this.dispatchEvent(event);
    }

    override connectedCallback() {
        super.connectedCallback();
        // Load pet profile from localStorage
        const saved = localStorage.getItem('petProfile');
        if (saved) {
            this.petProfile = JSON.parse(saved);
        }
    }

    override render() {
        return html`
      <div class="tools-header">
        <div class="tools-title">🐾 Pet Care Tools</div>
        <button class="pet-profile-btn" @click=${this.togglePetProfile}>
          ${this.petProfile ? `🐕 ${this.petProfile.name}` : '➕ Add Pet Profile'}
        </button>
      </div>

      <div class="quick-actions">
        ${this.quickActions.map(action => html`
          <div class="action-card" @click=${() => this.handleActionClick(action.id)}>
            <div class="action-icon">${action.icon}</div>
            <div class="action-title">${action.title}</div>
            <div class="action-description">${action.description}</div>
          </div>
        `)}
      </div>

      ${this.showPetProfile ? html`
        <form class="pet-profile-form" @submit=${(e: Event) => { e.preventDefault(); this.savePetProfile(); }}>
          <h3>🐾 Pet Profile</h3>
          <div class="form-row">
            <div class="form-group">
              <label for="name">Pet Name *</label>
              <input type="text" name="name" required .value=${this.petProfile?.name || ''}>
            </div>
            <div class="form-group">
              <label for="species">Species *</label>
              <select name="species" required .value=${this.petProfile?.species || ''}>
                <option value="">Select species</option>
                <option value="dog">🐕 Dog</option>
                <option value="cat">🐱 Cat</option>
                <option value="bird">🦜 Bird</option>
                <option value="fish">🐠 Fish</option>
                <option value="rabbit">🐰 Rabbit</option>
                <option value="hamster">🐹 Hamster</option>
                <option value="other">🐾 Other</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="breed">Breed</label>
              <input type="text" name="breed" .value=${this.petProfile?.breed || ''}>
            </div>
            <div class="form-group">
              <label for="age">Age (years)</label>
              <input type="number" name="age" min="0" max="50" .value=${this.petProfile?.age?.toString() || ''}>
            </div>
            <div class="form-group">
              <label for="weight">Weight (lbs)</label>
              <input type="number" name="weight" min="0" .value=${this.petProfile?.weight?.toString() || ''}>
            </div>
          </div>
          <button type="submit" class="save-profile-btn">💾 Save Profile</button>
        </form>
      ` : ''}
    `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pet-care-tools': PetCareTools;
    }
}
