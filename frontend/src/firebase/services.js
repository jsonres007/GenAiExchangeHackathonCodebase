import { db, auth } from './config';
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  addDoc, 
  query, 
  where, 
  getDocs 
} from 'firebase/firestore';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  updateProfile 
} from 'firebase/auth';

// User Authentication Services
export const registerUser = async (email, password, displayName) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Update profile with display name
    await updateProfile(user, { displayName });
    
    // Create user document in Firestore
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      email,
      displayName,
      createdAt: new Date(),
      preferences: {
        theme: 'light',
        notifications: true,
        language: 'en'
      }
    });
    
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const logoutUser = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// User Data Services
export const getUserData = async (userId) => {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (userDoc.exists()) {
      return { success: true, userData: userDoc.data() };
    } else {
      return { success: false, error: 'User not found' };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateUserData = async (userId, userData) => {
  try {
    await updateDoc(doc(db, 'users', userId), userData);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// User Preferences Services
export const updateUserPreferences = async (userId, preferences) => {
  try {
    await updateDoc(doc(db, 'users', userId), { preferences });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Trip Services
export const createTrip = async (userId, tripData) => {
  try {
    // Add trip to Firestore
    const tripRef = await addDoc(collection(db, 'trips'), {
      ...tripData,
      userId,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    return { success: true, tripId: tripRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getTrip = async (tripId) => {
  try {
    const tripDoc = await getDoc(doc(db, 'trips', tripId));
    if (tripDoc.exists()) {
      return { success: true, tripData: tripDoc.data() };
    } else {
      return { success: false, error: 'Trip not found' };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateTrip = async (tripId, tripData) => {
  try {
    await updateDoc(doc(db, 'trips', tripId), {
      ...tripData,
      updatedAt: new Date()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getUserTrips = async (userId) => {
  try {
    const tripsQuery = query(collection(db, 'trips'), where('userId', '==', userId));
    const querySnapshot = await getDocs(tripsQuery);
    
    const trips = [];
    querySnapshot.forEach((doc) => {
      trips.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, trips };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Itinerary Services
export const saveItinerary = async (tripId, itineraryData) => {
  try {
    // Add itinerary to Firestore
    const itineraryRef = await addDoc(collection(db, 'itineraries'), {
      ...itineraryData,
      tripId,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    // Update trip with itinerary reference
    await updateDoc(doc(db, 'trips', tripId), {
      itineraryId: itineraryRef.id,
      updatedAt: new Date()
    });
    
    return { success: true, itineraryId: itineraryRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getItinerary = async (itineraryId) => {
  try {
    const itineraryDoc = await getDoc(doc(db, 'itineraries', itineraryId));
    if (itineraryDoc.exists()) {
      return { success: true, itineraryData: itineraryDoc.data() };
    } else {
      return { success: false, error: 'Itinerary not found' };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateItinerary = async (itineraryId, itineraryData) => {
  try {
    await updateDoc(doc(db, 'itineraries', itineraryId), {
      ...itineraryData,
      updatedAt: new Date()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Booking Services
export const createBooking = async (userId, tripId, itineraryId, bookingData) => {
  try {
    // Add booking to Firestore
    const bookingRef = await addDoc(collection(db, 'bookings'), {
      userId,
      tripId,
      itineraryId,
      ...bookingData,
      status: 'confirmed',
      createdAt: new Date()
    });
    
    // Update trip status
    await updateDoc(doc(db, 'trips', tripId), {
      status: 'booked',
      bookingId: bookingRef.id,
      updatedAt: new Date()
    });
    
    return { success: true, bookingId: bookingRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getBooking = async (bookingId) => {
  try {
    const bookingDoc = await getDoc(doc(db, 'bookings', bookingId));
    if (bookingDoc.exists()) {
      return { success: true, bookingData: bookingDoc.data() };
    } else {
      return { success: false, error: 'Booking not found' };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getUserBookings = async (userId) => {
  try {
    const bookingsQuery = query(collection(db, 'bookings'), where('userId', '==', userId));
    const querySnapshot = await getDocs(bookingsQuery);
    
    const bookings = [];
    querySnapshot.forEach((doc) => {
      bookings.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, bookings };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
