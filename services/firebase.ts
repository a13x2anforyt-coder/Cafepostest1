import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signInWithEmailAndPassword, 
  signOut,
  onAuthStateChanged,
  User 
} from "firebase/auth";
import { 
  getFirestore, 
  collection, 
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc
} from "firebase/firestore";
import { Product } from "../types";

const firebaseConfig = {
  apiKey: "AIzaSyAHCmJMPi5pgWJWb--HHJhl9maCkXjOCSs",
  authDomain: "kittipobpos.firebaseapp.com",
  projectId: "kittipobpos",
  storageBucket: "kittipobpos.firebasestorage.app",
  messagingSenderId: "795447884927",
  appId: "1:795447884927:web:c465086de1531049fc534a",
  measurementId: "G-YETH79CCW1"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Auth Providers
const googleProvider = new GoogleAuthProvider();

export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Error logging in with Google", error);
    throw error;
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error logging out", error);
  }
};

// Data Fetching
export const fetchProducts = async (): Promise<Product[]> => {
  try {
    // Changed collection from "cafe" to "products" as requested
    const querySnapshot = await getDocs(collection(db, "products"));
    const products: Product[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      products.push({
        id: doc.id,
        name: data.title || data.name || "Unknown Item",
        price: Number(data.price) || 0,
        image: data.image || "https://picsum.photos/200/200",
        category: data.category || "Other",
        description: data.detail || data.description || "",
        unit: data.unit || "unit",
        status: data.status || "In Stock"
      });
    });
    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

// CRUD Operations
export const addProductToDB = async (productData: Omit<Product, 'id'>) => {
  try {
    // Map internal Product type to Firestore schema requested
    const firestoreData = {
      title: productData.name,
      price: Number(productData.price),
      unit: productData.unit || 'unit',
      detail: productData.description || '',
      image: productData.image,
      category: productData.category,
      status: productData.status || 'In Stock'
    };
    
    const docRef = await addDoc(collection(db, "products"), firestoreData);
    return { id: docRef.id, ...productData };
  } catch (error) {
    console.error("Error adding product:", error);
    throw error;
  }
};

export const updateProductInDB = async (id: string, productData: Partial<Product>) => {
  try {
    const productRef = doc(db, "products", id);
    
    const firestoreData: any = {};
    if (productData.name) firestoreData.title = productData.name;
    if (productData.price) firestoreData.price = Number(productData.price);
    if (productData.unit) firestoreData.unit = productData.unit;
    if (productData.description !== undefined) firestoreData.detail = productData.description;
    if (productData.image) firestoreData.image = productData.image;
    if (productData.category) firestoreData.category = productData.category;
    if (productData.status) firestoreData.status = productData.status;

    await updateDoc(productRef, firestoreData);
    return true;
  } catch (error) {
    console.error("Error updating product:", error);
    throw error;
  }
};

export const deleteProductFromDB = async (id: string) => {
  try {
    await deleteDoc(doc(db, "products", id));
    return true;
  } catch (error) {
    console.error("Error deleting product:", error);
    throw error;
  }
};

// Fallback Data
export const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Espresso', price: 50, category: 'Drink', image: 'https://i0.wp.com/coffeeculture.asia/wp-content/uploads/2022/05/Espresso-coffee-Coffee-Culture-Thailand.jpg?fit=512%2C512&ssl=1', description: '100% Energy Boost', status: 'In Stock' },
  { id: '2', name: 'Milk Tea', price: 50, category: 'Drink', image: 'https://www.internationaldessertsblog.com/wp-content/uploads/2022/08/IDB-Featured-Image-2-1.png', description: 'Sweet & Creamy', status: 'In Stock' },
  { id: '3', name: 'Americano', price: 50, category: 'Drink', image: 'https://mhw-3bomberthailand.com/wp-content/uploads/2024/09/%E0%B8%97%E0%B8%B3%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B8%A3%E0%B8%B9%E0%B9%89%E0%B8%88%E0%B8%B1%E0%B8%87AmericanoVSLongBlack%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B8%95%E0%B9%88%E0%B8%B2%E0%B8%87%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%84%E0%B8%B8%E0%B8%93%E0%B8%AD%E0%B8%B2%E0%B8%88%E0%B9%84%E0%B8%A1%E0%B9%88%E0%B9%80%E0%B8%84%E0%B8%A2%E0%B8%A3%E0%B8%B9%E0%B9%89-10-2000x2000.jpg', description: 'All day focus', status: 'In Stock' },
];