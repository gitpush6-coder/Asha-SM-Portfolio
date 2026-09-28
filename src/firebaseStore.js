// ==========================================================================
// AASHA-SM TECHNOLOGIES — FIREBASE STORE
// Handles Firestore database operations + Firebase Authentication
// ==========================================================================

import { db, auth } from './firebase';
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
  onSnapshot
} from 'firebase/firestore';
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';

// ==========================================================================
// LEADS — Firestore CRUD
// ==========================================================================

// Add new lead to Firestore (called from ContactModal)
export const addLeadToFirestore = async (leadData) => {
  try {
    const docRef = await addDoc(collection(db, 'leads'), {
      ...leadData,
      createdAt: serverTimestamp(),
      status: leadData.status || 'New',
      priority: leadData.priority || 'High',
      notes: leadData.notes || '',
      followUpDate: leadData.followUpDate || '',
      assignedTo: leadData.assignedTo || 'Unassigned'
    });
    console.log('✅ Lead saved to Firestore:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('❌ Error adding lead to Firestore:', error);
    throw error;
  }
};

// Get all leads from Firestore
export const getLeadsFromFirestore = async () => {
  try {
    const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(d => ({
      id: d.id,
      ...d.data(),
      date: d.data().createdAt?.toDate?.()?.toISOString() || new Date().toISOString()
    }));
  } catch (error) {
    console.error('❌ Error getting leads from Firestore:', error);
    return [];
  }
};

// Real-time leads listener (for Admin Panel)
export const subscribeToLeads = (callback) => {
  const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const leads = snapshot.docs.map(d => ({
      id: d.id,
      ...d.data(),
      date: d.data().createdAt?.toDate?.()?.toISOString() || new Date().toISOString()
    }));
    callback(leads);
  });
};

// Update lead in Firestore
export const updateLeadInFirestore = async (id, updates) => {
  try {
    const leadRef = doc(db, 'leads', id);
    await updateDoc(leadRef, {
      ...updates,
      updatedAt: serverTimestamp()
    });
    console.log('✅ Lead updated in Firestore:', id);
  } catch (error) {
    console.error('❌ Error updating lead in Firestore:', error);
    throw error;
  }
};

// Delete lead from Firestore
export const deleteLeadFromFirestore = async (id) => {
  try {
    await deleteDoc(doc(db, 'leads', id));
    console.log('✅ Lead deleted from Firestore:', id);
  } catch (error) {
    console.error('❌ Error deleting lead from Firestore:', error);
    throw error;
  }
};

// ==========================================================================
// FIREBASE AUTHENTICATION — Admin Login
// ==========================================================================

// Admin Login with Email + Password
export const loginAdmin = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log('✅ Admin logged in:', userCredential.user.email);
    return { success: true, user: userCredential.user };
  } catch (error) {
    console.error('❌ Login error:', error.code);
    let message = 'Login failed. Please try again.';
    if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
      message = 'Invalid email or password.';
    } else if (error.code === 'auth/too-many-requests') {
      message = 'Too many failed attempts. Try again later.';
    }
    return { success: false, message };
  }
};

// Admin Logout
export const logoutAdmin = async () => {
  try {
    await signOut(auth);
    console.log('✅ Admin logged out');
  } catch (error) {
    console.error('❌ Logout error:', error);
  }
};

// Subscribe to Auth State Changes
export const subscribeToAuthState = (callback) => {
  return onAuthStateChanged(auth, callback);
};
