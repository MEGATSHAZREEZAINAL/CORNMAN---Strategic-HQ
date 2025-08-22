import React, { useState, useCallback, useEffect, useRef } from 'react';
import { db, storage } from './services/firebaseConfig';
import { collection, onSnapshot, addDoc, doc, updateDoc, query, getDocs, where, serverTimestamp, Timestamp } from '@firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from '@firebase/storage';

import { PhoneShellProvider } from './contexts/PhoneShellContext';
import { MainLayout } from './components/layout/MainLayout';
import DashboardPage from './components/pages/DashboardPage';
import FinancePage from './components/pages/FinancePage';
import CustomersPage from './components/pages/CustomersPage';
import WebsitePage from './components/pages/WebsitePage';
import MarketingPage from './components/pages/MarketingPage';
import StrategyPage from './components/pages/StrategyPage';
import ProjectsPage from './components/pages/ProjectsPage';
import SettingsPage from './components/pages/SettingsPage';


import {
  BASE_PROMPT,
  PRODUCT_CARDS,
  GROWTH_CARDS,
  BIZ_OPS_CARDS,
  MARKETING_CARDS,
  ROADMAP_DATA,
} from './constants';
import { generateGeminiContent, scanReceipt } from './services/geminiService';
import type { IdeaCardData, ScheduledPost, Sale, InventoryItem, Customer, Invoice, Project, ExpenseItem, ComposerCardData } from './types';

const MONTHLY_GOAL = 10000;

const getBestSeller = (sales: Sale[]): string => {
    if (sales.length === 0) return 'N/A';
    const counts = sales.reduce((acc, sale) => {
        acc[sale.product] = (acc[sale.product] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);
    return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
};


function App(): React.ReactNode {
  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [totalRevenue, setTotalRevenue] = useState<number>(0);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [expenses, setExpenses] = useState<ExpenseItem[]>([]);
  const [activePage, setActivePage] = useState('dashboard');

  const [aiInsight, setAiInsight] = useState('');
  const [isBriefingLoading, setIsBriefingLoading] = useState(true);
  const [isBotConnected, setIsBotConnected] = useState(false);

  // Refs for AI Advisor to prevent re-running useEffect
  const salesRef = useRef(sales);
  const inventoryRef = useRef(inventory);
  const totalRevenueRef = useRef(totalRevenue);

  useEffect(() => {
    salesRef.current = sales;
    inventoryRef.current = inventory;
    totalRevenueRef.current = totalRevenue;
  }, [sales, inventory, totalRevenue]);

  // --- FIREBASE REAL-TIME LISTENERS ---
  useEffect(() => {
    const q = collection(db, "sales");
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const salesData: Sale[] = [];
      let revenue = 0;
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        salesData.push({ id: doc.id, ...data } as Sale);
        revenue += data.amount;
      });
      setSales(salesData.sort((a, b) => (b.timestamp as any) - (a.timestamp as any)));
      setTotalRevenue(revenue);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = collection(db, "inventory");
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const inventoryData: InventoryItem[] = [];
      querySnapshot.forEach((doc) => {
        inventoryData.push({ id: doc.id, ...doc.data() } as InventoryItem);
      });
      setInventory(inventoryData);
    });
    return () => unsubscribe();
  }, []);
  
  useEffect(() => {
    const q = collection(db, "customers");
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const customersData: Customer[] = [];
      querySnapshot.forEach((doc) => {
        customersData.push({ id: doc.id, ...doc.data() } as Customer);
      });
      setCustomers(customersData);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = collection(db, "invoices");
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const invoicesData: Invoice[] = [];
      querySnapshot.forEach((doc) => {
        invoicesData.push({ id: doc.id, ...doc.data() } as Invoice);
      });
      setInvoices(invoicesData.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = collection(db, "projects");
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const projectsData: Project[] = [];
      querySnapshot.forEach((doc) => {
        projectsData.push({ id: doc.id, ...doc.data() } as Project);
      });
      setProjects(projectsData);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = collection(db, "expenses");
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const expensesData: ExpenseItem[] = [];
      querySnapshot.forEach((doc) => {
        expensesData.push({ id: doc.id, ...doc.data() } as ExpenseItem);
      });
      setExpenses(expensesData.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = collection(db, "scheduledPosts");
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const postsData: ScheduledPost[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        // Convert Firestore Timestamp to JS Date string if necessary
        const scheduledAt = data.scheduledAt instanceof Timestamp ? data.scheduledAt.toDate().toISOString() : data.scheduledAt;
        const publishedAt = data.publishedAt instanceof Timestamp ? data.publishedAt.toDate().toISOString() : data.publishedAt;
        postsData.push({ id: doc.id, ...data, scheduledAt, publishedAt } as ScheduledPost);
      });
      setScheduledPosts(postsData);
    });
    return () => unsubscribe();
  }, []);
  // --- END FIREBASE LISTENERS ---


  // Financial calculations
  const cogs = totalRevenue * 0.4;
  const fixedExpenses = 1500;
  const variableExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalExpenses = fixedExpenses + variableExpenses;
  const profit = totalRevenue - cogs - totalExpenses;

  // AI Strategic Advisor
  useEffect(() => {
    const generateInsight = async () => {
        setIsBriefingLoading(true);
        
        const bestSeller = getBestSeller(salesRef.current);
        const lowStockItems = inventoryRef.current.filter(i => i.stock < i.threshold);

        const prompt = `
            ${BASE_PROMPT}
            You are the AI Strategic Advisor for CORNMAN.
            Analyze the following real-time business data and provide ONE concise, actionable strategic recommendation in Bahasa Melayu.
            The recommendation should be direct, insightful, and help the user achieve their goal of RM10k/month revenue. If a product is selling unusually fast, suggest a temporary dynamic price increase.

            CURRENT DATA:
            - Total Revenue (Month-to-Date): RM${totalRevenueRef.current.toFixed(2)}
            - Best-selling item (based on recent sales): ${bestSeller}
            - Low Stock Items: ${lowStockItems.map(i => `${i.name} (${i.stock} units)`).join(', ') || 'None'}

            Based on this data, what is the SINGLE MOST IMPORTANT thing I should do right now?
            Keep it short (2-3 sentences), like a real-time alert from an advisor. Start with a clear header like 'CADANGAN STRATEGIK:' or 'AMARAN OPERASI:'.
        `;
        const insight = await generateGeminiContent(prompt);
        setAiInsight(insight);
        setIsBriefingLoading(false);
    };

    generateInsight(); // Initial call
    const insightInterval = setInterval(generateInsight, 60000); // Update every 60 seconds

    return () => clearInterval(insightInterval);

  }, []);


  const handleSchedule = useCallback(async (platform: ComposerCardData['title'], content: string) => {
    const newPost = {
        platform,
        content,
        scheduledAt: new Date().toISOString(),
        status: 'scheduled'
    };
    await addDoc(collection(db, "scheduledPosts"), newPost);
  }, []);
  
  const handleManualRestock = useCallback(async (itemId: string) => {
      const item = inventory.find(i => i.id === itemId);
      if(item) {
        const itemDocRef = doc(db, "inventory", itemId);
        await updateDoc(itemDocRef, {
            stock: item.stock + 50
        });
      }
  }, [inventory]);
  
  const handleAutoRestock = useCallback(async (itemName: string): Promise<string> => {
    const q = query(collection(db, "inventory"), where("name", "==", itemName));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
        const itemDoc = querySnapshot.docs[0];
        const currentStock = itemDoc.data().stock;
        await updateDoc(itemDoc.ref, {
            stock: currentStock + 50
        });
        return `Pesanan untuk 50 unit ${itemName} telah dibuat. Stok dikemaskini.`;
    }
    return `Item '${itemName}' tidak dijumpai dalam inventori.`;
  }, []);

  const handleGenerateInvoice = useCallback(async (sale: Sale) => {
    const customer = customers.find(c => c.id === sale.customerId);
    if (!customer) return;

    const newInvoice = {
      customerName: customer.name,
      amount: sale.amount,
      date: new Date().toISOString(),
      status: Math.random() > 0.5 ? 'paid' : 'pending',
    };
    await addDoc(collection(db, 'invoices'), newInvoice);
  }, [customers]);

  const handleAddCustomer = useCallback(async (name: string, phone: string) => {
      const newCustomer = {
          name,
          phone,
          lastSeen: new Date().toISOString(),
          totalSpent: 0
      };
      await addDoc(collection(db, 'customers'), newCustomer);
  }, []);
  
  const handleConnectBot = useCallback(() => {
    setIsBotConnected(true);
  }, []);

  const handleAddProject = useCallback(async (title: string) => {
    const newProject = {
        title: title.split('\n')[0].replace(/NAMA:|RAKAN KOLABORASI:|JENIS PESAING:/, '').trim(),
        description: title,
        status: 'Perancangan',
        tasks: [
            { id: 'task1', text: 'Kaji kos bahan & harga jualan', completed: false },
            { id: 'task2', text: 'Reka pembungkusan / visual', completed: false },
            { id: 'task3', text: 'Rancang strategi pelancaran', completed: false },
            { id: 'task4', text: 'Laksanakan pelancaran', completed: false }
        ]
    };
    await addDoc(collection(db, 'projects'), newProject);
    setActivePage('projects');
  }, []);

  const handleToggleTask = useCallback(async (projectId: string, taskId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (project) {
        const updatedTasks = project.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
        const projectDocRef = doc(db, 'projects', projectId);
        await updateDoc(projectDocRef, { tasks: updatedTasks });
    }
  }, [projects]);

  const handleScanReceipt = useCallback(async (receiptFile: File) => {
      // 1. Convert file to base64 for Gemini
      const reader = new FileReader();
      const base64String = await new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result?.toString().split(',')[1] || '');
        reader.onerror = error => reject(error);
        reader.readAsDataURL(receiptFile);
      });

      if (!base64String) {
        return { success: false, message: "Could not read file." };
      }

      try {
          // 2. Upload the original file to Firebase Storage
          const fileName = `${Date.now()}-${receiptFile.name}`;
          const imageRef = ref(storage, `receipts/${fileName}`);
          const snapshot = await uploadBytes(imageRef, receiptFile);
          const downloadURL = await getDownloadURL(snapshot.ref);

          // 3. Send base64 to Gemini for scanning
          const result = await scanReceipt(base64String);

          // 4. Save expense data (including the image URL) to Firestore
          const newExpensesPromises = result.items.map((item: any) => {
              const newExpense = {
                  date: result.date || new Date().toISOString().split('T')[0],
                  category: item.category || 'Lain-lain',
                  description: item.description,
                  amount: item.amount,
                  imageUrl: downloadURL // Add the image URL here
              };
              return addDoc(collection(db, 'expenses'), newExpense);
          });
          await Promise.all(newExpensesPromises);
          return { success: true };
      } catch (error: any) {
          console.error("Error in handleScanReceipt:", error);
          return { success: false, message: error.message };
      }
  }, []);

  const renderActivePage = () => {
    switch(activePage) {
      case 'dashboard':
        return <DashboardPage
          sales={sales}
          inventory={inventory}
          totalRevenue={totalRevenue}
          onRestock={handleManualRestock}
          aiInsight={aiInsight}
          isBriefingLoading={isBriefingLoading}
          onAutoRestock={handleAutoRestock}
          onGenerateInvoice={handleGenerateInvoice}
          isBotConnected={isBotConnected}
          isSystemHandover={false}
          onConnectBot={handleConnectBot}
        />;
      case 'finance':
        return <FinancePage
          invoices={invoices}
          financials={{
              totalRevenue,
              cogs,
              expenses: fixedExpenses,
              variableExpenses,
              profit,
              goal: MONTHLY_GOAL,
          }}
          expenses={expenses}
          onScanReceipt={handleScanReceipt}
        />
      case 'customers':
        return <CustomersPage customers={customers} onAddCustomer={handleAddCustomer} />;
      case 'website':
        return <WebsitePage />;
      case 'marketing':
        return <MarketingPage
          marketingCards={MARKETING_CARDS}
          onSchedulePost={handleSchedule}
          scheduledPosts={scheduledPosts}
        />;
      case 'strategy':
        return <StrategyPage
          productCards={PRODUCT_CARDS}
          growthCards={GROWTH_CARDS}
          bizOpsCards={BIZ_OPS_CARDS}
          onAddProject={handleAddProject}
          roadmapData={ROADMAP_DATA}
        />;
       case 'projects':
        return <ProjectsPage projects={projects} onToggleTask={handleToggleTask} />;
       case 'system':
        return <DashboardPage
          sales={sales}
          inventory={inventory}
          totalRevenue={totalRevenue}
          onRestock={handleManualRestock}
          aiInsight={aiInsight}
          isBriefingLoading={isBriefingLoading}
          onAutoRestock={handleAutoRestock}
          onGenerateInvoice={handleGenerateInvoice}
          isBotConnected={isBotConnected}
          isSystemHandover={true}
          onConnectBot={handleConnectBot}
        />;
      case 'settings':
          return <SettingsPage />;
      default:
        return <DashboardPage
          sales={sales}
          inventory={inventory}
          totalRevenue={totalRevenue}
          onRestock={handleManualRestock}
          aiInsight={aiInsight}
          isBriefingLoading={isBriefingLoading}
          onAutoRestock={handleAutoRestock}
          onGenerateInvoice={handleGenerateInvoice}
          isBotConnected={isBotConnected}
          isSystemHandover={false}
          onConnectBot={handleConnectBot}
        />;
    }
  }


  return (
    <PhoneShellProvider>
      <MainLayout activePage={activePage} setActivePage={setActivePage}>
        {renderActivePage()}
      </MainLayout>
    </PhoneShellProvider>
  );
}

export default App;