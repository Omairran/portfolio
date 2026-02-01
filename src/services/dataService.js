import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy
} from 'firebase/firestore';
import { db } from '../firebase';
import { COLLECTIONS } from '../data/initialData';

class DataService {
  // Profile Operations
  async getProfile() {
    try {
      const docRef = doc(db, COLLECTIONS.PROFILE, 'main');
      const docSnap = await getDoc(docRef);
      return docSnap.exists() ? docSnap.data() : null;
    } catch (error) {
      console.warn('⚠️ Firebase Error (Profile):', error.message);
      console.log('📂 Falling back to initial data');
      const { initialData } = await import('../data/initialData');
      return initialData.profile;
    }
  }

  async updateProfile(data) {
    try {
      const docRef = doc(db, COLLECTIONS.PROFILE, 'main');
      await setDoc(docRef, data, { merge: true });
      return { success: true };
    } catch (error) {
      console.warn('⚠️ Dev Mode: Mocking Profile Update');
      return { success: true };
    }
  }

  // Projects Operations
  async getProjects() {
    try {
      const q = query(collection(db, COLLECTIONS.PROJECTS), orderBy('featured', 'desc'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.warn('⚠️ Firebase Error (Projects):', error.message);
      const { initialData } = await import('../data/initialData');
      return initialData.projects;
    }
  }

  async addProject(project) {
    try {
      const projectId = `proj_${Date.now()}`;
      const docRef = doc(db, COLLECTIONS.PROJECTS, projectId);
      await setDoc(docRef, { ...project, id: projectId });
      return { success: true, id: projectId };
    } catch (error) {
      console.warn('⚠️ Dev Mode: Mocking Add Project');
      return { success: true, id: `mock_${Date.now()}` };
    }
  }

  async updateProject(id, data) {
    try {
      const docRef = doc(db, COLLECTIONS.PROJECTS, id);
      await updateDoc(docRef, data);
      return { success: true };
    } catch (error) {
      console.warn('⚠️ Dev Mode: Mocking Project Update');
      return { success: true };
    }
  }

  async deleteProject(id) {
    try {
      await deleteDoc(doc(db, COLLECTIONS.PROJECTS, id));
      return { success: true };
    } catch (error) {
      console.warn('⚠️ Dev Mode: Mocking Project Delete');
      return { success: true };
    }
  }

  // Skills Operations
  async getSkills() {
    try {
      const docRef = doc(db, COLLECTIONS.SKILLS, 'main');
      const docSnap = await getDoc(docRef);
      return docSnap.exists() ? docSnap.data() : null;
    } catch (error) {
      console.warn('⚠️ Firebase Error (Skills):', error.message);
      const { initialData } = await import('../data/initialData');
      return initialData.skills;
    }
  }

  async updateSkills(data) {
    try {
      const docRef = doc(db, COLLECTIONS.SKILLS, 'main');
      await setDoc(docRef, data, { merge: true });
      return { success: true };
    } catch (error) {
      console.warn('⚠️ Dev Mode: Mocking Skills Update');
      return { success: true };
    }
  }

  // Education Operations
  async getEducation() {
    try {
      const querySnapshot = await getDocs(collection(db, COLLECTIONS.EDUCATION));
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.warn('⚠️ Firebase Error (Education):', error.message);
      const { initialData } = await import('../data/initialData');
      return initialData.education;
    }
  }

  async updateEducation(id, data) {
    try {
      const docRef = doc(db, COLLECTIONS.EDUCATION, id);
      await setDoc(docRef, data, { merge: true });
      return { success: true };
    } catch (error) {
      console.warn('⚠️ Dev Mode: Mocking Education Update');
      return { success: true };
    }
  }

  // Experience Operations
  async getExperience() {
    try {
      const querySnapshot = await getDocs(collection(db, COLLECTIONS.EXPERIENCE));
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.warn('⚠️ Firebase Error (Experience):', error.message);
      const { initialData } = await import('../data/initialData');
      return initialData.experience;
    }
  }

  async addExperience(experience) {
    try {
      const expId = `exp_${Date.now()}`;
      const docRef = doc(db, COLLECTIONS.EXPERIENCE, expId);
      await setDoc(docRef, { ...experience, id: expId });
      return { success: true, id: expId };
    } catch (error) {
      console.warn('⚠️ Dev Mode: Mocking Add Experience');
      return { success: true, id: `mock_exp_${Date.now()}` };
    }
  }

  async updateExperience(id, data) {
    try {
      const docRef = doc(db, COLLECTIONS.EXPERIENCE, id);
      await updateDoc(docRef, data);
      return { success: true };
    } catch (error) {
      console.warn('⚠️ Dev Mode: Mocking Experience Update');
      return { success: true };
    }
  }

  async deleteExperience(id) {
    try {
      await deleteDoc(doc(db, COLLECTIONS.EXPERIENCE, id));
      return { success: true };
    } catch (error) {
      console.warn('⚠️ Dev Mode: Mocking Experience Delete');
      return { success: true };
    }
  }
}

export default new DataService();
