
/**
 * Mock API Service for NX Research
 * Separated into the 'backend' folder to simulate service-layer architecture.
 */

export interface EnrollmentData {
  name: string;
  email: string;
  phone: string;
  program: string;
  message?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  picture?: string;
}

export const MockAPI = {
  // Official Contact Info
  CONTACT_EMAIL: 'nxresearches@gmail.com',
  CONTACT_PHONE: '+91 (Institutional Support)',

  submitEnrollment: async (data: EnrollmentData): Promise<{ success: boolean; message: string }> => {
    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Backend received enrollment:', data);
    
    // Basic server-side style validation simulation
    if (!data.email.includes('@')) {
      return { success: false, message: 'Invalid email address provided to server.' };
    }

    return { 
      success: true, 
      message: `Identity verified, ${data.name.split(' ')[0]}. Your research profile is initializing. Please check your frequency at ${data.email}.` 
    };
  },

  googleLogin: async (): Promise<{ success: boolean; user?: User }> => {
    // Simulate Google OAuth handshake
    await new Promise(resolve => setTimeout(resolve, 1800));
    return {
      success: true,
      user: {
        id: 'google-oauth-node-x',
        name: 'Research Candidate',
        email: 'candidate@nxresearch.org',
        picture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Candidate'
      }
    };
  },

  getTestimonials: async () => {
    return [
      {
        id: 1,
        name: "Arjun Mehta",
        role: "Lead Researcher @ NeuralCore",
        content: "NX Research completely changed how I look at coding. It's not about syntax; it's about building sovereign systems.",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun"
      },
      {
        id: 2,
        name: "Sarah Chen",
        role: "Systems Architect",
        content: "The 1-to-1 mentorship helped me publish my first paper in an international journal. Unparalleled technical depth.",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
      }
    ];
  }
};
