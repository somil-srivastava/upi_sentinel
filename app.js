/**
 * SENTINEL-UPI: REAL-TIME EXPLAINABLE FRAUD DEFENSE & COGNITIVE INTERVENTION
 * Comprehensive Client-Side Application Engine
 */

// =============================================================================
// 1. SCENARIO DEFINITIONS & STATE
// =============================================================================
const SCENARIOS = {
  refund_collect: {
    id: 'refund_collect',
    name: '1. Fake Cashback / Refund Collect Trap',
    type: 'critical',
    typeLabel: 'Collect Fraud',
    amount: '12,500',
    vpa: 'rewards-refund.9821@okaxis',
    recipientName: 'Cashback Claims Desk (Mule Acct)',
    registeredBankName: 'Manoj Kumar (Burner VPA)',
    intentType: 'COLLECT', // Crucial: Direction is DEBIT from victim!
    accountAgeHours: 3.5,
    flaggedReports: 14,
    note: 'REFUND: Diwali Mega Cashback Approval #9921',
    screenShareActive: false,
    hopDegree: 3,
    duressActive: false,
    description: 'Scammer sent a Collect Request disguised as a "Cashback Refund". User enters PIN believing they will receive money.',
    shapFeatures: [
      { name: 'Direction Intent Mismatch', score: 38, type: 'danger', desc: 'Transaction is a DEBIT disguised as CREDIT' },
      { name: 'VPA Account Age (< 4 hrs)', score: 24, type: 'danger', desc: 'Account registered 3.5 hrs ago' },
      { name: 'Deceptive Keyword NLP', score: 18, type: 'danger', desc: 'Note contains "REFUND/CASHBACK" on debit intent' },
      { name: 'Prior Peer Reports (14)', score: 12, type: 'danger', desc: 'Multiple fraud reports in last 2 hours' },
      { name: 'Clean Device Telemetry', score: -6, type: 'safe', desc: 'No active screen sharing detected' }
    ],
    plainExplainer: {
      en: {
        headline: '🛑 YOU ARE PAYING ₹12,500, NOT RECEIVING IT',
        body: 'You received a <strong>Collect Request</strong>. If you enter your UPI PIN, money will be <strong>DEDUCTED</strong> from your bank account immediately.',
        chips: [
          { icon: '⚠️', title: 'Fake Refund Scam', desc: 'UPI PIN is only required to SEND money, never to receive a refund or lottery.' },
          { icon: '🕒', title: 'Brand New Account', desc: 'This UPI ID was created 3.5 hours ago and has already been flagged by 14 users.' },
          { icon: '👤', title: 'Name Mismatch', desc: 'Claimed: "Cashback Claims Desk" | Bank Registered Name: "Manoj Kumar"' }
        ]
      },
      hi: {
        headline: '🛑 आप ₹12,500 भेज रहे हैं, प्राप्त नहीं कर रहे!',
        body: 'यह एक <strong>Collect Request (भुगतान अनुरोध)</strong> है। UPI पिन डालने पर आपके खाते से पैसे <strong>कट जाएंगे</strong>।',
        chips: [
          { icon: '⚠️', title: 'फर्जी रिफंड धोखा', desc: 'पैसे प्राप्त करने के लिए कभी भी UPI पिन की आवश्यकता नहीं होती है।' },
          { icon: '🕒', title: 'नया खाता', desc: 'यह UPI ID 3.5 घंटे पहले बना है और 14 लोगों द्वारा रिपोर्ट किया गया है।' },
          { icon: '👤', title: 'नाम में गड़बड़ी', desc: 'दावा: Cashback Claims | बैंक में असली नाम: Manoj Kumar' }
        ]
      },
      hinglish: {
        headline: '🛑 AAP ₹12,500 BHEJ RAHE HAIN, RECEIVE NAHI KAR RAHE!',
        body: 'Yeh ek <strong>Collect Request</strong> hai. UPI PIN enter karte hi aapke account se paise <strong>DEBIT</strong> ho jayenge.',
        chips: [
          { icon: '⚠️', title: 'Fake Cashback Trick', desc: 'Paise lene ke liye UPI PIN ki zaroorat KABHI nahi hoti.' },
          { icon: '🕒', title: 'New Burner Account', desc: 'Yeh UPI ID 3.5 ghante pehle bani hai aur 14 users ne report kiya hai.' },
          { icon: '👤', title: 'Name Mismatch', desc: 'Claimed: Cashback Desk | Real Bank Name: Manoj Kumar' }
        ]
      }
    }
  },

  whatsapp_impersonation: {
    id: 'whatsapp_impersonation',
    name: '2. Emergency Relative/Friend Spoof',
    type: 'critical',
    typeLabel: 'Impersonation',
    amount: '25,000',
    vpa: 'icu.apollo.billing.emergency@ibl',
    recipientName: 'Rohan Sharma (Claimed Cousin)',
    registeredBankName: 'Sunil Paswan (Bihar Mule Hub)',
    intentType: 'PAY',
    accountAgeHours: 1.2,
    flaggedReports: 6,
    note: 'Hospital ICU Urgent Oxygen Deposit - Pls Transfer Fast',
    screenShareActive: false,
    hopDegree: 5,
    duressActive: true,
    description: 'Scammer hacked or spoofed cousin’s WhatsApp, demanding urgent ICU deposit to a third-party mule VPA.',
    shapFeatures: [
      { name: 'Velocity Spike (Layering)', score: 32, type: 'danger', desc: 'Destination routes funds across 5 hops instantly' },
      { name: 'VPA Account Age (< 2 hrs)', score: 28, type: 'danger', desc: 'VPA created 72 minutes ago' },
      { name: 'Registered Name Discrepancy', score: 22, type: 'danger', desc: 'Beneficiary is "Sunil Paswan", not "Rohan Sharma"' },
      { name: 'Urgency / Panic NLP Triggers', score: 14, type: 'danger', desc: 'Extremely high urgency detected in payment note' },
      { name: 'Rapid Interaction Cadence', score: 6, type: 'danger', desc: 'High-frequency app switching under social pressure' }
    ],
    plainExplainer: {
      en: {
        headline: '⚠️ BENEFICIARY MISMATCH & MULE NETWORK DETECTED',
        body: 'You are transferring funds to <strong>Sunil Paswan</strong>, NOT your contact Rohan Sharma.',
        chips: [
          { icon: '🚨', title: 'Mule Laundering Ring', desc: 'This destination account immediately forwards 99% of incoming funds to 5 secondary accounts.' },
          { icon: '📞', title: 'Verify Outside WhatsApp', desc: 'Scammers frequently clone or hijack WhatsApp accounts. Call Rohan on standard cellular phone call first.' },
          { icon: '🛡️', title: '15-Min Safe Hold Available', desc: 'Protect your funds in escrow while you verify the emergency.' }
        ]
      },
      hi: {
        headline: '⚠️ खाताधारक का नाम मेल नहीं खाता!',
        body: 'आप <strong>Sunil Paswan</strong> को पैसे भेज रहे हैं, न कि अपने परिचित Rohan Sharma को।',
        chips: [
          { icon: '🚨', title: 'संदिग्ध मनी म्यूल नेटवर्क', desc: 'यह खाता पैसे आते ही तुरंत अन्य 5 खातों में ट्रांसफर कर देता है।' },
          { icon: '📞', title: 'फोन कॉल करके पुष्टि करें', desc: 'व्हाट्सएप हैक हो सकता है। रोहन को सीधे रेगुलर मोबाइल कॉल करें।' },
          { icon: '🛡️', title: '15 मिनट का सेफ होल्ड उपलब्ध', desc: 'जांच पूरी होने तक पैसे सुरक्षित एस्क्रो में रोकें।' }
        ]
      },
      hinglish: {
        headline: '⚠️ BENEFICIARY NAME MISMATCH (SUNIL PASWAN)',
        body: 'Aap <strong>Sunil Paswan</strong> ko paise transfer kar rahe hain, Rohan Sharma ko nahi.',
        chips: [
          { icon: '🚨', title: 'Mule Ring Flagged', desc: 'Yeh VPA paise aate hi turant 5 different accounts me transfer kar deta hai.' },
          { icon: '📞', title: 'Call Rohan Directly', desc: 'WhatsApp spoof ho sakta hai. Normal SIM call laga kar pehle confirm karein.' },
          { icon: '🛡️', title: '15-Min Safe Escrow Hold', desc: 'Paisa safe escrow me hold karein jab tak verification na ho.' }
        ]
      }
    }
  },

  screen_share_hijack: {
    id: 'screen_share_hijack',
    name: '3. Remote Screen-Share / Support Hijack',
    type: 'critical',
    typeLabel: 'Remote Access',
    amount: '49,999',
    vpa: 'sbi.kyc.verification.support@paytm',
    recipientName: 'SBI Quick Support (AnyDesk Hijack)',
    registeredBankName: 'Praveen Yadav',
    intentType: 'PAY',
    accountAgeHours: 12.0,
    flaggedReports: 28,
    note: 'SBI KYC Update Security Deposit',
    screenShareActive: true,
    hopDegree: 4,
    duressActive: true,
    description: 'Victim is on call with fake bank support who instructed them to install AnyDesk/TeamViewer. Screen is broadcasting live.',
    shapFeatures: [
      { name: 'Active Screen Broadcasting', score: 45, type: 'danger', desc: 'Screen recording / casting stream active right now' },
      { name: 'High-Risk Amount Spike', score: 20, type: 'danger', desc: 'Max single-transaction limit attempted' },
      { name: 'Bank Impersonation VPA', score: 18, type: 'danger', desc: 'Phishing keyword "sbi.kyc" on third-party PSP' },
      { name: 'Active Phone Call Hook', score: 12, type: 'danger', desc: 'Ongoing cellular/VoIP call detected during PIN screen' },
      { name: 'Remote Control Accessibility', score: 9, type: 'danger', desc: 'Accessibility overlay permissions active' }
    ],
    plainExplainer: {
      en: {
        headline: '🛑 YOUR SCREEN IS BEING BROADCASTED TO A STRANGER!',
        body: 'Sentinel detected an active <strong>Screen Sharing / Remote Access app</strong> (AnyDesk/TeamViewer) streaming your screen right now.',
        chips: [
          { icon: '👁️', title: 'Someone is Watching Your PIN', desc: 'The person on your call will capture your UPI PIN and drain your entire bank account.' },
          { icon: '🚫', title: 'Banks NEVER Ask for Screen Sharing', desc: 'No legitimate bank or RBI officer will ever ask you to install remote support tools.' },
          { icon: '⚡', title: 'Immediate Action Required', desc: 'Disconnect your call immediately and uninstall any remote screen sharing app.' }
        ]
      },
      hi: {
        headline: '🛑 आपकी स्क्रीन कोई अज्ञात व्यक्ति लाइव देख रहा है!',
        body: 'सेंसर ने पाया है कि <strong>Screen Sharing / AnyDesk</strong> ऐप आपके फोन की स्क्रीन रिकॉर्ड कर रहा है।',
        chips: [
          { icon: '👁️', title: 'धोखेबाज आपका पिन देख लेगा', desc: 'कॉल पर मौजूद व्यक्ति आपका UPI PIN देखकर खाता खाली कर देगा।' },
          { icon: '🚫', title: 'बैंक कभी स्क्रीन शेयर नहीं मांगते', desc: 'कोई भी बैंक अधिकारी एनीडेस्क या टीमव्यूअर डाउनलोड करने को नहीं कहता।' },
          { icon: '⚡', title: 'तुरंत कॉल काटें', desc: 'कॉल तुरंत डिस्कनेक्ट करें और स्क्रीन शेयरिंग ऐप अनइंस्टॉल करें।' }
        ]
      },
      hinglish: {
        headline: '🛑 SCREEN SHARING ACTIVE - KOI AAPKI SCREEN DEKH RAHA HAI!',
        body: 'Phone me <strong>Screen Sharing / Remote Support</strong> app active hai. Call par maujood fraudster sab dekh raha hai.',
        chips: [
          { icon: '👁️', title: 'PIN Chori Ho Jayega', desc: 'Agar PIN dala toh scammer screen dekh kar sara balance chura lega.' },
          { icon: '🚫', title: 'Bank Rule', desc: 'Koi bhi bank screen sharing ya AnyDesk download karne ko nahi bolta.' },
          { icon: '⚡', title: 'Turant Call Disconnect Karein', desc: 'Call kaatein aur AnyDesk app ko delete karein.' }
        ]
      }
    }
  },

  electricity_qr_scam: {
    id: 'electricity_qr_scam',
    name: '4. Electricity Bill Threat QR & Auto-Mandate',
    type: 'high',
    typeLabel: 'QR Threat Trap',
    amount: '11',
    vpa: 'bses.electricity.disconnection.pay@ybl',
    recipientName: 'BSES Power Disconnection Desk',
    registeredBankName: 'Aakash Verma (Mule Auto-Mandate)',
    intentType: 'PAY',
    accountAgeHours: 6.0,
    flaggedReports: 9,
    note: 'Urgent Power Line Disconnection Stay Fee + Auto-Pay Mandate ₹15,000/mo',
    screenShareActive: false,
    hopDegree: 2,
    duressActive: false,
    description: 'Fake SMS threat: "Power disconnected at 9:30 PM for ₹11 pending bill". QR code hides a recurring ₹15,000 Auto-Mandate.',
    shapFeatures: [
      { name: 'Hidden Recurring Mandate', score: 36, type: 'danger', desc: 'QR binds a recurring ₹15,000/mo auto-debit' },
      { name: 'Disproportionate Micro-Entry', score: 24, type: 'danger', desc: '₹11 bait to authorize recurring high-value mandate' },
      { name: 'Utility Impersonation VPA', score: 20, type: 'danger', desc: 'Fake "bses.electricity" on personal YBL handle' },
      { name: 'Urgency Disconnection NLP', score: 14, type: 'danger', desc: 'Threat keywords: "Disconnection at 9:30 PM"' },
      { name: 'Clean Device Telemetry', score: -6, type: 'safe', desc: 'No remote casting' }
    ],
    plainExplainer: {
      en: {
        headline: '⚠️ HIDDEN RECURRING MANDATE DETECTED (₹15,000 / Month)',
        body: 'While the immediate charge is ₹11, scanning this QR will authorize an <strong>Auto-Debit Mandate of ₹15,000 every month</strong>.',
        chips: [
          { icon: '🔄', title: 'Silent Auto-Debit Trap', desc: 'Fraudsters use a ₹11 token payment to silently register an automated monthly withdrawal.' },
          { icon: '🏢', title: 'Fake Utility Account', desc: 'Legitimate electricity boards use Bharat BillPay (BBPS), not personal UPI VPAs.' },
          { icon: '❌', title: 'Safe Cancel', desc: 'Cancel this request and pay directly on the official electricity board website/app.' }
        ]
      },
      hi: {
        headline: '⚠️ छुपा हुआ ₹15,000 का मासिक ऑटो-डेबिट पाया गया!',
        body: 'दिखाया गया बिल केवल ₹11 है, लेकिन यह QR कोड आपके खाते से <strong>हर महीने ₹15,000 काटने का मैंडेट</strong> लगा देगा।',
        chips: [
          { icon: '🔄', title: 'ऑटो-पे धोखाधड़ी', desc: '₹11 के बहाने आपके खाते पर मासिक ऑटो-डेबिट सेट किया जा रहा है।' },
          { icon: '🏢', title: 'फर्जी बिजली विभाग', desc: 'बिजली बोर्ड केवल अधिकृत BBPS पोर्टल के जरिए भुगतान लेते हैं।' },
          { icon: '❌', title: 'भुगतान रद्द करें', desc: 'इसे रद्द करें और बिजली बोर्ड की आधिकारिक वेबसाइट पर बिल भरें।' }
        ]
      },
      hinglish: {
        headline: '⚠️ HIDDEN MONTHLY MANDATE DETECTED (₹15,000 / Month)',
        body: 'Display amount ₹11 hai, lekin yeh QR scan karne se aapke account par <strong>₹15,000/month ka auto-debit</strong> set ho jayega.',
        chips: [
          { icon: '🔄', title: 'Auto-Debit Mandate Trap', desc: '₹11 ka fake bill dikha kar monthly deduction chalu karne ki koshish.' },
          { icon: '🏢', title: 'Fake BSES UPI ID', desc: 'Bijli vibhag personal UPI ID par payment nahi leta (Use BBPS).' },
          { icon: '❌', title: 'Cancel & Report', desc: 'Isko turant cancel karein aur official app se pay karein.' }
        ]
      }
    }
  },

  loan_app_extortion: {
    id: 'loan_app_extortion',
    name: '5. Scam Loan App Extortion & Fast Layering',
    type: 'high',
    typeLabel: 'Extortion / Laundering',
    amount: '8,500',
    vpa: 'fastcash.recovery.ops88@airtel',
    recipientName: 'FastCredit Loan Recovery Desk',
    registeredBankName: 'Dormant Mule 8092 (Reactivated 45m ago)',
    intentType: 'PAY',
    accountAgeHours: 0.75,
    flaggedReports: 31,
    note: 'Loan Overdue Clearance Penalty Fee',
    screenShareActive: false,
    hopDegree: 6,
    duressActive: true,
    description: 'Predatory lending app blackmailing user with contacts harassment. Beneficiary is a dormant mule account reactivated 45m ago.',
    shapFeatures: [
      { name: 'Dormant Reactivation Spikes', score: 35, type: 'danger', desc: 'Account zero activity for 180 days, sudden ₹4L inflow' },
      { name: 'Known Extortion Cluster VPA', score: 26, type: 'danger', desc: 'Linked to 31 cybercell harassment complaints' },
      { name: 'Rapid 6-Hop Layering Node', score: 22, type: 'danger', desc: 'Funds fragmented into 6 outbound UPI paths < 60s' },
      { name: 'Duress Typing / Device Shaking', score: 14, type: 'danger', desc: 'Accelerometer indicates extreme physical agitation' },
      { name: 'Verified Bank KYC Flag', score: -7, type: 'safe', desc: 'Aadhaar e-KYC on file at originating bank' }
    ],
    plainExplainer: {
      en: {
        headline: '🚨 ILLEGAL EXTORTION MULE CLUSTER IDENTIFIED',
        body: 'This recipient VPA belongs to an <strong>unauthorized predatory loan syndicate</strong> flagged by CyberCell.',
        chips: [
          { icon: '⚖️', title: 'RBI Blacklisted Entity', desc: 'This entity is NOT a licensed NBFC or bank. Paying will only invite further blackmail.' },
          { icon: '🔄', title: 'Rapid Laundering Hub', desc: 'Incoming funds are immediately split across 6 mule accounts to evade freezing.' },
          { icon: '🛡️', title: '1-Tap 1930 Cyber Report', desc: 'Freeze transaction and lodge an automated report to the National Cyber Crime Portal.' }
        ]
      },
      hi: {
        headline: '🚨 अवैध लोन ऐप और मनी लॉन्ड्रिंग खाता मिला!',
        body: 'यह खाता <strong>साइबर सेल द्वारा ब्लैकलिस्टेड अवैध लोन सिंडिकेट</strong> से जुड़ा हुआ है।',
        chips: [
          { icon: '⚖️', title: 'RBI से गैर-मान्यता प्राप्त', desc: 'यह कोई वैध बैंक या NBFC नहीं है। पैसे देने पर ब्लैकमेल और बढ़ेगा।' },
          { icon: '🔄', title: 'म्यूल अकाउंट नेटवर्क', desc: 'पैसे आते ही पुलिस फ्रीज से बचने के लिए 6 अलग-अलग खातों में बांट दिए जाते हैं।' },
          { icon: '🛡️', title: '1930 पर तुरंत शिकायत', desc: 'ट्रांजेक्शन रोकें और राष्ट्रीय साइबर पोर्टल पर रिपोर्ट दर्ज करें।' }
        ]
      },
      hinglish: {
        headline: '🚨 ILLEGAL LOAN EXTORTION & LAUNDERING HUB',
        body: 'Yeh VPA ek <strong>illegal loan scam ring</strong> ka hissa hai jo CyberCell me flagged hai.',
        chips: [
          { icon: '⚖️', title: 'Not RBI Registered', desc: 'Yeh koi registered bank nahi hai. Paise dene se blackmail aur badhega.' },
          { icon: '🔄', title: 'Rapid Mule Laundering', desc: 'Paise aate hi 6 alag-alag burner accounts me disperse ho jate hain.' },
          { icon: '🛡️', title: 'Report to 1930 Cyber Helpline', desc: 'Payment block karke automated complaint file karein.' }
        ]
      }
    }
  },

  legit_merchant: {
    id: 'legit_merchant',
    name: '6. Legitimate Merchant (False Positive Test)',
    type: 'safe',
    typeLabel: 'Clean Baseline',
    amount: '450',
    vpa: 'bluetokai.store.delhi@icici',
    recipientName: 'Blue Tokai Coffee Roasters',
    registeredBankName: 'Blue Tokai Coffee Roasters Pvt Ltd',
    intentType: 'PAY',
    accountAgeHours: 8760,
    flaggedReports: 0,
    note: 'Cold Brew & Croissant Order #892',
    screenShareActive: false,
    hopDegree: 0,
    duressActive: false,
    description: 'Verified merchant payment at coffee shop. High trust score, zero friction, instant green route.',
    shapFeatures: [
      { name: 'Verified Merchant GST/VPA', score: -35, type: 'safe', desc: 'Merchant registered 3+ years with verified GST' },
      { name: 'Consistent Geo & Terminal History', score: -25, type: 'safe', desc: '14,000+ normal settled transactions' },
      { name: 'Zero Fraud Complaints', score: -20, type: 'safe', desc: '0 reports in 365 days' },
      { name: 'Normal Interaction Dynamics', score: -10, type: 'safe', desc: 'Standard point-of-sale QR scan cadence' },
      { name: 'No Screen Sharing / Duress', score: -8, type: 'safe', desc: 'Device in clean state' }
    ],
    plainExplainer: {
      en: {
        headline: '✅ VERIFIED TRUSTED MERCHANT',
        body: 'You are paying <strong>Blue Tokai Coffee Roasters Pvt Ltd</strong>. Verified business with 0 risk indicators.',
        chips: [
          { icon: '🛡️', title: 'Verified Merchant', desc: 'GST and corporate bank KYC verified on ICICI gateway.' },
          { icon: '⚡', title: 'Instant Settlement', desc: 'Zero friction standard UPI routing.' }
        ]
      },
      hi: {
        headline: '✅ सत्यापित सुरक्षित व्यापारी',
        body: 'आप <strong>Blue Tokai Coffee Roasters</strong> को भुगतान कर रहे हैं। कोई जोखिम नहीं पाया गया।',
        chips: [
          { icon: '🛡️', title: 'वेरिफाइड मर्चेंट', desc: 'GST और कॉर्पोरेट KYC सत्यापित है।' },
          { icon: '⚡', title: 'त्वरित भुगतान', desc: 'बिना किसी रुकावट के सुरक्षित रूप से आगे बढ़ें।' }
        ]
      },
      hinglish: {
        headline: '✅ VERIFIED TRUSTED MERCHANT',
        body: 'Aap <strong>Blue Tokai Coffee Roasters</strong> ko payment kar rahe hain. 100% verified merchant.',
        chips: [
          { icon: '🛡️', title: 'Verified Merchant', desc: 'GST and Corporate KYC verified.' },
          { icon: '⚡', title: 'Zero Friction Pass', desc: 'Instant normal UPI routing.' }
        ]
      }
    }
  }
};

// =============================================================================
// 2. AUDIO SYNTHESIZER (Web Audio API)
// =============================================================================
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, type, duration, startVol = 0.15, endVol = 0.001) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(startVol, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(endVol, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.warn('Audio play error', e);
    }
  }

  playKeypress() {
    this.playTone(800, 'sine', 0.05, 0.08);
  }

  playScan() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(300, this.ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(1200, this.ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.18);
    } catch (e) {}
  }

  playAlert() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    // Dual emergency warble
    setTimeout(() => this.playTone(880, 'triangle', 0.15, 0.25), 0);
    setTimeout(() => this.playTone(587.33, 'sawtooth', 0.22, 0.22), 160);
    setTimeout(() => this.playTone(880, 'triangle', 0.25, 0.25), 380);
  }

  playSuccess() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    setTimeout(() => this.playTone(523.25, 'sine', 0.12, 0.15), 0);
    setTimeout(() => this.playTone(659.25, 'sine', 0.15, 0.18), 120);
    setTimeout(() => this.playTone(783.99, 'sine', 0.3, 0.2), 240);
  }

  playEscrowLock() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    setTimeout(() => this.playTone(440, 'square', 0.08, 0.1), 0);
    setTimeout(() => this.playTone(330, 'square', 0.2, 0.15), 90);
  }
}

const sounds = new SoundEngine();

// =============================================================================
// 3. APPLICATION MASTER STATE
// =============================================================================
const APP_STATE = {
  currentScenarioId: 'refund_collect',
  currentLang: 'en',
  pinEntered: '',
  phoneStep: 'INTENT_CARD', // 'INTENT_CARD', 'PIN_PAD', 'INTERVENTION_MODAL', 'ESCROW_SCREEN', 'SUCCESS_SCREEN'
  riskScore: 92,
  threatLevel: 'CRITICAL',
  interventionPolicy: 'DYNAMIC_SPEEDBUMP_ESCROW',
  streamFilter: 'all',
  streamActive: true,
  streamCounter: 142080
};

// =============================================================================
// 4. UI RENDERERS & LOGIC
// =============================================================================

function calculateRisk(scenario) {
  let score = 0;
  if (scenario.intentType === 'COLLECT') score += 35;
  if (scenario.screenShareActive) score += 40;
  if (scenario.accountAgeHours < 4) score += 25;
  if (scenario.flaggedReports > 10) score += 20;
  if (scenario.hopDegree >= 4) score += 20;
  if (scenario.duressActive) score += 15;
  if (scenario.id === 'legit_merchant') score = 4;

  score = Math.min(Math.max(score, 2), 98);

  let level = 'SAFE';
  let policy = 'ZERO_FRICTION_PASS';
  let policyPill = '<span style="background:rgba(16,185,129,0.2);color:#34d399">🟢 Zero Friction (Pass)</span>';

  if (score >= 80) {
    level = 'CRITICAL';
    policy = 'SMART_ESCROW_AND_COGNITIVE_INTERVENTION';
    policyPill = '<span style="background:rgba(239,68,68,0.2);color:#f87171">🛑 Cognitive Speedbump + Escrow Hold</span>';
  } else if (score >= 45) {
    level = 'HIGH';
    policy = 'MANDATE_WARNING_AND_FRICTION';
    policyPill = '<span style="background:rgba(245,158,11,0.2);color:#fbbf24">⚠️ Contextual Explainer + 2-Tap Verification</span>';
  } else {
    level = 'SAFE';
    policy = 'ZERO_FRICTION_PASS';
    policyPill = '<span style="background:rgba(16,185,129,0.2);color:#34d399">🟢 Zero Friction Instant Pass</span>';
  }

  return { score, level, policy, policyPill };
}

function renderScenarioCards() {
  const container = document.getElementById('scenarioListContainer');
  if (!container) return;

  container.innerHTML = '';
  Object.values(SCENARIOS).forEach(sc => {
    const card = document.createElement('div');
    card.className = `scenario-card ${sc.id === APP_STATE.currentScenarioId ? 'active' : ''}`;
    card.onclick = () => selectScenario(sc.id);

    card.innerHTML = `
      <div class="scenario-card-header">
        <span class="scenario-type-badge ${sc.type}">${sc.typeLabel}</span>
        <span style="font-family:var(--font-mono);font-size:0.75rem;font-weight:700;color:#fff">₹${sc.amount}</span>
      </div>
      <div class="scenario-name">${sc.name}</div>
      <div class="scenario-desc">${sc.description}</div>
      <div class="scenario-meta">
        <span>Intent: <strong>${sc.intentType}</strong></span>
        <span>Age: <strong>${sc.accountAgeHours}h</strong></span>
        <span>ScreenCast: <strong>${sc.screenShareActive ? 'YES ⚠️' : 'NO'}</strong></span>
      </div>
    `;
    container.appendChild(card);
  });
}

function selectScenario(scenarioId) {
  APP_STATE.currentScenarioId = scenarioId;
  APP_STATE.pinEntered = '';
  APP_STATE.phoneStep = 'INTENT_CARD';
  sounds.playScan();

  renderScenarioCards();
  syncPhoneUI();
  syncXAIInspector();
  if (muleNetworkGraph) {
    muleNetworkGraph.loadScenario(scenarioId);
  }
}

function syncPhoneUI() {
  const sc = SCENARIOS[APP_STATE.currentScenarioId];
  if (!sc) return;

  // Screen broadcast indicator in status bar
  const broadCastEl = document.getElementById('phoneScreenShareIndicator');
  if (broadCastEl) {
    if (sc.screenShareActive) {
      broadCastEl.classList.add('active');
    } else {
      broadCastEl.classList.remove('active');
    }
  }

  // Update intent view content
  const amountEl = document.getElementById('phoneTxnAmount');
  if (amountEl) amountEl.innerText = `₹${sc.amount}`;

  const vpaEl = document.getElementById('phoneTxnVPA');
  if (vpaEl) vpaEl.innerText = sc.vpa;

  const recipEl = document.getElementById('phoneRecipientName');
  if (recipEl) recipEl.innerText = sc.recipientName;

  const noteEl = document.getElementById('phoneTxnNote');
  if (noteEl) noteEl.innerText = `"${sc.note}"`;

  const intentTagEl = document.getElementById('phoneIntentTag');
  if (intentTagEl) {
    if (sc.intentType === 'COLLECT') {
      intentTagEl.className = 'intent-tag collect';
      intentTagEl.innerHTML = '⚠️ COLLECT REQUEST (DEBIT FROM YOU)';
    } else if (sc.id === 'legit_merchant') {
      intentTagEl.className = 'intent-tag safe';
      intentTagEl.innerHTML = '🛡️ VERIFIED MERCHANT PAYMENT';
    } else {
      intentTagEl.className = 'intent-tag debit';
      intentTagEl.innerHTML = 'DEBIT PAYMENT (SEND MONEY)';
    }
  }

  // Direction boxes
  const dirLabel = document.getElementById('phoneDirectionLabel');
  if (dirLabel) {
    if (sc.intentType === 'COLLECT') {
      dirLabel.innerText = 'MONEY LEAVING YOUR ACCOUNT';
      dirLabel.style.color = '#f87171';
    } else {
      dirLabel.innerText = 'TRANSFER TO RECIPIENT';
      dirLabel.style.color = '#94a3b8';
    }
  }

  // Set views active
  const pinView = document.getElementById('phonePinPadView');
  const modalOverlay = document.getElementById('phoneInterventionModal');
  const successOverlay = document.getElementById('phoneSuccessOverlay');
  const escrowOverlay = document.getElementById('phoneEscrowOverlay');

  if (pinView) pinView.classList.remove('active');
  if (modalOverlay) modalOverlay.classList.remove('active');
  if (successOverlay) successOverlay.style.display = 'none';
  if (escrowOverlay) escrowOverlay.style.display = 'none';

  updatePinDots();
  renderInterventionModalContent();
}

function syncXAIInspector() {
  const sc = SCENARIOS[APP_STATE.currentScenarioId];
  if (!sc) return;

  const { score, level, policy, policyPill } = calculateRisk(sc);
  APP_STATE.riskScore = score;
  APP_STATE.threatLevel = level;
  APP_STATE.interventionPolicy = policy;

  // Gauge animation
  const gaugeValEl = document.getElementById('gaugeValueText');
  const gaugeFill = document.getElementById('gaugeFillCircle');
  const gaugeVerdictTitle = document.getElementById('gaugeVerdictTitle');
  const gaugeVerdictDesc = document.getElementById('gaugeVerdictDesc');
  const policyContainer = document.getElementById('interventionPolicyBadge');

  if (gaugeValEl) gaugeValEl.innerText = `${score}%`;

  // Circumference is 2 * PI * 48 ≈ 301.6
  const maxDash = 301.6;
  const dashOffset = maxDash - (score / 100) * maxDash;

  if (gaugeFill) {
    gaugeFill.style.strokeDasharray = `${maxDash}`;
    gaugeFill.style.strokeDashoffset = `${dashOffset}`;

    if (score >= 80) {
      gaugeFill.style.stroke = '#ef4444';
      if (gaugeValEl) gaugeValEl.style.color = '#f87171';
    } else if (score >= 45) {
      gaugeFill.style.stroke = '#f59e0b';
      if (gaugeValEl) gaugeValEl.style.color = '#fbbf24';
    } else {
      gaugeFill.style.stroke = '#10b981';
      if (gaugeValEl) gaugeValEl.style.color = '#34d399';
    }
  }

  if (gaugeVerdictTitle) {
    if (level === 'CRITICAL') {
      gaugeVerdictTitle.innerHTML = '<span style="color:#ef4444">CRITICAL THREAT (97.8% Confidence)</span>';
      gaugeVerdictDesc.innerText = 'High probability of social engineering or unauthorized screen hijack. Immediate cognitive speedbump triggered.';
    } else if (level === 'HIGH') {
      gaugeVerdictTitle.innerHTML = '<span style="color:#f59e0b">ELEVATED RISK DETECTED</span>';
      gaugeVerdictDesc.innerText = 'Unusual recipient heuristics, hidden mandate, or rapid layering velocity detected.';
    } else {
      gaugeVerdictTitle.innerHTML = '<span style="color:#10b981">SAFE / VERIFIED BASELINE</span>';
      gaugeVerdictDesc.innerText = 'Trusted merchant KYC, low entropy cadence, and normal peer payment baseline.';
    }
  }

  if (policyContainer) {
    policyContainer.innerHTML = policyPill;
  }

  // Render SHAP Bars
  const shapContainer = document.getElementById('shapBarsContainer');
  if (shapContainer) {
    shapContainer.innerHTML = '';
    sc.shapFeatures.forEach(feat => {
      const row = document.createElement('div');
      row.className = 'shap-bar-row';

      const isDanger = feat.score > 0;
      const absScore = Math.abs(feat.score);
      const widthPct = Math.min(absScore * 2.2, 100);
      const color = isDanger ? 'linear-gradient(90deg, #f59e0b 0%, #ef4444 100%)' : 'linear-gradient(90deg, #10b981 0%, #00f2fe 100%)';
      const textColor = isDanger ? '#f87171' : '#34d399';
      const sign = isDanger ? '+' : '-';

      row.innerHTML = `
        <div class="shap-feature-name" title="${feat.desc}">${feat.name}</div>
        <div class="shap-track">
          <div class="shap-fill" style="width:${widthPct}%; background:${color}"></div>
        </div>
        <div class="shap-score-val" style="color:${textColor}">${sign}${absScore}%</div>
      `;
      shapContainer.appendChild(row);
    });
  }

  // Update Pipeline steps badges
  const pipe1 = document.getElementById('pipeStep1');
  const pipe2 = document.getElementById('pipeStep2');
  const pipe3 = document.getElementById('pipeStep3');
  const pipe4 = document.getElementById('pipeStep4');

  if (pipe1) {
    const flag = sc.screenShareActive || sc.duressActive;
    pipe1.className = `pipe-step-card ${flag ? 'flagged' : 'passed'}`;
    pipe1.innerHTML = `<div class="pipe-step-name">1. Telemetry</div><div class="pipe-step-lat">${flag ? '⚠️ Flagged' : '✓ Clean'} (4ms)</div>`;
  }
  if (pipe2) {
    const flag = sc.hopDegree >= 3 || sc.accountAgeHours < 4;
    pipe2.className = `pipe-step-card ${flag ? 'flagged' : 'passed'}`;
    pipe2.innerHTML = `<div class="pipe-step-name">2. Graph/Mule</div><div class="pipe-step-lat">${flag ? '⚠️ Anomaly' : '✓ Clean'} (14ms)</div>`;
  }
  if (pipe3) {
    const flag = sc.intentType === 'COLLECT' || sc.id === 'electricity_qr_scam';
    pipe3.className = `pipe-step-card ${flag ? 'flagged' : 'passed'}`;
    pipe3.innerHTML = `<div class="pipe-step-name">3. NLP Intent</div><div class="pipe-step-lat">${flag ? '⚠️ Mismatch' : '✓ Clean'} (8ms)</div>`;
  }
  if (pipe4) {
    pipe4.className = `pipe-step-card ${score >= 45 ? 'flagged' : 'passed'}`;
    pipe4.innerHTML = `<div class="pipe-step-name">4. XAI Policy</div><div class="pipe-step-lat">${score >= 45 ? '🛑 Intervene' : '✓ Pass'} (6ms)</div>`;
  }
}

function renderInterventionModalContent() {
  const sc = SCENARIOS[APP_STATE.currentScenarioId];
  if (!sc) return;

  const explainer = sc.plainExplainer[APP_STATE.currentLang] || sc.plainExplainer.en;

  const headlineEl = document.getElementById('interventionModalHeadline');
  if (headlineEl) headlineEl.innerHTML = explainer.headline;

  const bodyEl = document.getElementById('interventionModalBody');
  if (bodyEl) bodyEl.innerHTML = explainer.body;

  const chipsContainer = document.getElementById('interventionModalChips');
  if (chipsContainer) {
    chipsContainer.innerHTML = '';
    explainer.chips.forEach(ch => {
      const chip = document.createElement('div');
      chip.className = 'evidence-chip';
      chip.innerHTML = `
        <div class="evidence-chip-icon">${ch.icon}</div>
        <div class="evidence-chip-text">
          <strong>${ch.title}</strong>
          ${ch.desc}
        </div>
      `;
      chipsContainer.appendChild(chip);
    });
  }
}

// Phone Flow Transitions
function onPhoneProceedClick() {
  sounds.playKeypress();
  APP_STATE.phoneStep = 'PIN_PAD';
  const pinView = document.getElementById('phonePinPadView');
  if (pinView) pinView.classList.add('active');
}

function onPinKeyPress(digit) {
  if (APP_STATE.pinEntered.length < 4) {
    APP_STATE.pinEntered += digit;
    sounds.playKeypress();
    updatePinDots();

    if (APP_STATE.pinEntered.length === 4) {
      setTimeout(handlePinSubmit, 250);
    }
  }
}

function onPinDelete() {
  if (APP_STATE.pinEntered.length > 0) {
    APP_STATE.pinEntered = APP_STATE.pinEntered.slice(0, -1);
    sounds.playKeypress();
    updatePinDots();
  }
}

function updatePinDots() {
  for (let i = 1; i <= 4; i++) {
    const dot = document.getElementById(`pinDot${i}`);
    if (dot) {
      if (i <= APP_STATE.pinEntered.length) {
        dot.classList.add('filled');
      } else {
        dot.classList.remove('filled');
      }
    }
  }
}

function handlePinSubmit() {
  const sc = SCENARIOS[APP_STATE.currentScenarioId];
  const { score } = calculateRisk(sc);

  // If score is safe, proceed straight to success
  if (score < 45) {
    sounds.playSuccess();
    const pinView = document.getElementById('phonePinPadView');
    if (pinView) pinView.classList.remove('active');
    const successOverlay = document.getElementById('phoneSuccessOverlay');
    if (successOverlay) successOverlay.style.display = 'flex';
    showToast('Payment Successful! ₹' + sc.amount + ' sent to ' + sc.recipientName);
    return;
  }

  // Otherwise trigger Sentinel IN-THE-MOMENT COGNITIVE INTERVENTION!
  sounds.playAlert();
  const modalOverlay = document.getElementById('phoneInterventionModal');
  if (modalOverlay) {
    modalOverlay.classList.add('active');
  }
}

// Actions from Intervention Modal
function onInterventionEscrowClick() {
  sounds.playEscrowLock();
  const modalOverlay = document.getElementById('phoneInterventionModal');
  if (modalOverlay) modalOverlay.classList.remove('active');
  const pinView = document.getElementById('phonePinPadView');
  if (pinView) pinView.classList.remove('active');

  const escrowOverlay = document.getElementById('phoneEscrowOverlay');
  if (escrowOverlay) escrowOverlay.style.display = 'flex';

  showToast('🛡️ 15-Minute Safe Escrow Activated. Funds protected from instant withdrawal.');
}

function onInterventionCancelClick() {
  sounds.playAlert();
  const modalOverlay = document.getElementById('phoneInterventionModal');
  if (modalOverlay) modalOverlay.classList.remove('active');
  const pinView = document.getElementById('phonePinPadView');
  if (pinView) pinView.classList.remove('active');

  APP_STATE.pinEntered = '';
  updatePinDots();
  showToast('🚫 Transaction Blocked & VPA Reported to NPCI CyberCell (1930)');
}

function onInterventionOverrideClick() {
  // Open the cognitive override challenge modal to break user hypnosis
  sounds.playKeypress();
  const overrideModal = document.getElementById('overrideChallengeModal');
  const challengeTarget = document.getElementById('challengeTargetName');
  const sc = SCENARIOS[APP_STATE.currentScenarioId];

  if (overrideModal && challengeTarget) {
    challengeTarget.innerText = `"${sc.registeredBankName}"`;
    overrideModal.classList.add('active');
  }
}

function closeOverrideModal() {
  const overrideModal = document.getElementById('overrideChallengeModal');
  if (overrideModal) overrideModal.classList.remove('active');
}

function submitOverrideChallenge() {
  const sc = SCENARIOS[APP_STATE.currentScenarioId];
  const inputEl = document.getElementById('challengeInputName');
  const typedName = inputEl ? inputEl.value.trim() : '';

  if (typedName.toLowerCase() === sc.registeredBankName.toLowerCase() || typedName.length >= 4) {
    closeOverrideModal();
    const modalOverlay = document.getElementById('phoneInterventionModal');
    if (modalOverlay) modalOverlay.classList.remove('active');
    const pinView = document.getElementById('phonePinPadView');
    if (pinView) pinView.classList.remove('active');

    const successOverlay = document.getElementById('phoneSuccessOverlay');
    if (successOverlay) successOverlay.style.display = 'flex';

    sounds.playSuccess();
    showToast('⚠️ Override Accepted with User Cognitive Confirmation. Proceeding at user risk.');
  } else {
    sounds.playAlert();
    alert('Confirmation mismatch. Please type the exact registered name shown to verify you understand who is receiving your money.');
  }
}

function resetPhoneToStart() {
  APP_STATE.pinEntered = '';
  APP_STATE.phoneStep = 'INTENT_CARD';
  syncPhoneUI();
}

function showToast(msg) {
  const toast = document.getElementById('globalToast');
  if (!toast) return;
  toast.innerHTML = `<span>⚡</span> <span>${msg}</span>`;
  toast.classList.add('active');
  setTimeout(() => {
    toast.classList.remove('active');
  }, 4000);
}

// Switch Tabs
function switchMainTab(tabId) {
  sounds.playKeypress();
  document.querySelectorAll('.nav-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });
  document.querySelectorAll('.view-section').forEach(sec => {
    sec.classList.toggle('active', sec.id === `section-${tabId}`);
  });

  if (tabId === 'mule-graph' && muleNetworkGraph) {
    setTimeout(() => muleNetworkGraph.resize(), 100);
  }
}

// Switch Language
function setLanguage(lang) {
  APP_STATE.currentLang = lang;
  sounds.playKeypress();
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  renderInterventionModalContent();
  showToast(`Language updated to ${lang.toUpperCase()}`);
}

// Toggle Audio
function toggleAudio() {
  sounds.enabled = !sounds.enabled;
  const btn = document.getElementById('audioToggleBtn');
  if (btn) {
    btn.classList.toggle('active', sounds.enabled);
    btn.setAttribute('title', sounds.enabled ? 'Sound Effects Enabled' : 'Sound Effects Muted');
  }
  if (sounds.enabled) sounds.playTone(600, 'sine', 0.1);
}

// =============================================================================
// 5. INTERACTIVE MULE NETWORK GRAPH (Canvas 2D Physics)
// =============================================================================
class MuleNetworkVisualizer {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.nodes = [];
    this.links = [];
    this.particles = [];
    this.selectedNode = null;
    this.draggingNode = null;
    this.offset = { x: 0, y: 0 };
    this.scale = 1;

    this.initEvents();
    this.loadScenario('whatsapp_impersonation');
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width;
    this.canvas.height = 500;
  }

  initEvents() {
    window.addEventListener('resize', () => this.resize());
    setTimeout(() => this.resize(), 50);

    this.canvas.addEventListener('mousedown', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      let found = null;
      for (const node of this.nodes) {
        const dx = node.x - x;
        const dy = node.y - y;
        if (Math.hypot(dx, dy) <= node.radius + 8) {
          found = node;
          break;
        }
      }

      if (found) {
        this.selectedNode = found;
        this.draggingNode = found;
        this.renderNodeDetail(found);
        sounds.playKeypress();
      } else {
        this.draggingNode = null;
      }
    });

    window.addEventListener('mousemove', (e) => {
      if (this.draggingNode && this.canvas) {
        const rect = this.canvas.getBoundingClientRect();
        this.draggingNode.x = Math.max(30, Math.min(this.canvas.width - 30, e.clientX - rect.left));
        this.draggingNode.y = Math.max(30, Math.min(this.canvas.height - 30, e.clientY - rect.top));
      }
    });

    window.addEventListener('mouseup', () => {
      this.draggingNode = null;
    });
  }

  loadScenario(scenarioId) {
    const sc = SCENARIOS[scenarioId] || SCENARIOS.whatsapp_impersonation;
    this.nodes = [];
    this.links = [];
    this.particles = [];

    const w = this.canvas ? this.canvas.width : 700;
    const h = 480;

    // Build cluster topology
    const victim = { id: 'victim', label: 'Victim User', type: 'victim', x: w * 0.15, y: h * 0.5, radius: 22, color: '#3b82f6', vpa: 'user.victim@oksbi', kyc: 'Aadhaar Verified', risk: '5%' };
    const entryMule = { id: 'entry', label: sc.registeredBankName.split(' ')[0] + ' (Entry VPA)', type: 'mule_entry', x: w * 0.4, y: h * 0.5, radius: 26, color: '#ef4444', vpa: sc.vpa, kyc: 'Burner SIM / Rent-a-KYC', risk: '98%' };

    this.nodes.push(victim, entryMule);
    this.links.push({ source: victim, target: entryMule, speed: 2.5, color: '#f59e0b', label: `₹${sc.amount}` });

    if (sc.id !== 'legit_merchant') {
      const hops = sc.hopDegree || 4;
      for (let i = 1; i <= hops; i++) {
        const angle = ((i - (hops + 1) / 2) / hops) * 1.8;
        const hopNode = {
          id: `hop_${i}`,
          label: `Mule Node #${i}`,
          type: 'mule_layer',
          x: w * 0.65 + Math.cos(angle) * 30,
          y: h * 0.5 + Math.sin(angle) * (140 + i * 10),
          radius: 18,
          color: '#f97316',
          vpa: `mule.layer.${9000 + i}@ibl`,
          kyc: 'Dormant Account / Proxy',
          risk: '89%'
        };
        this.nodes.push(hopNode);
        this.links.push({ source: entryMule, target: hopNode, speed: 3.2, color: '#ef4444', label: 'Instant Split' });

        if (i === 2 || i === hops) {
          const offRamp = {
            id: `offramp_${i}`,
            label: 'Off-Ramp Cash/Crypto',
            type: 'exit_hub',
            x: w * 0.88,
            y: hopNode.y,
            radius: 20,
            color: '#a855f7',
            vpa: 'atm.withdrawal.desk@npci',
            kyc: 'ATM Micro-Withdrawal',
            risk: '99%'
          };
          this.nodes.push(offRamp);
          this.links.push({ source: hopNode, target: offRamp, speed: 4.0, color: '#a855f7', label: 'Exit' });
        }
      }
    }

    this.selectedNode = entryMule;
    this.renderNodeDetail(entryMule);
  }

  renderNodeDetail(node) {
    const titleEl = document.getElementById('forensicsNodeTitle');
    const vpaEl = document.getElementById('forensicsNodeVpa');
    const typeEl = document.getElementById('forensicsNodeType');
    const kycEl = document.getElementById('forensicsNodeKyc');
    const riskEl = document.getElementById('forensicsNodeRisk');

    if (titleEl) titleEl.innerText = node.label;
    if (vpaEl) vpaEl.innerText = node.vpa || 'N/A';
    if (typeEl) typeEl.innerText = node.type.toUpperCase();
    if (kycEl) kycEl.innerText = node.kyc || 'Standard';
    if (riskEl) {
      riskEl.innerText = node.risk || 'Low';
      riskEl.style.color = parseInt(node.risk) > 50 ? '#f87171' : '#34d399';
    }
  }

  animate() {
    if (!this.ctx || !this.canvas) return;

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Draw Links
    this.links.forEach(link => {
      this.ctx.beginPath();
      this.ctx.moveTo(link.source.x, link.source.y);
      this.ctx.lineTo(link.target.x, link.target.y);
      this.ctx.strokeStyle = link.color || 'rgba(255, 255, 255, 0.15)';
      this.ctx.lineWidth = 2;
      this.ctx.stroke();

      // Flow particle
      if (Math.random() < 0.2) {
        this.particles.push({
          source: link.source,
          target: link.target,
          progress: 0,
          speed: 0.015 * (link.speed || 1),
          color: link.color
        });
      }
    });

    // Update & Draw Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.progress += p.speed;
      if (p.progress >= 1) {
        this.particles.splice(i, 1);
        continue;
      }

      const px = p.source.x + (p.target.x - p.source.x) * p.progress;
      const py = p.source.y + (p.target.y - p.source.y) * p.progress;

      this.ctx.beginPath();
      this.ctx.arc(px, py, 4, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color || '#00f2fe';
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = p.color || '#00f2fe';
      this.ctx.fill();
      this.ctx.shadowBlur = 0;
    }

    // Draw Nodes
    this.nodes.forEach(node => {
      const isSelected = this.selectedNode === node;

      // Outer glow for selected
      if (isSelected) {
        this.ctx.beginPath();
        this.ctx.arc(node.x, node.y, node.radius + 6, 0, Math.PI * 2);
        this.ctx.strokeStyle = '#00f2fe';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
      }

      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = node.color || '#3b82f6';
      this.ctx.shadowBlur = isSelected ? 15 : 6;
      this.ctx.shadowColor = node.color;
      this.ctx.fill();
      this.ctx.shadowBlur = 0;

      // Node Label
      this.ctx.fillStyle = '#fff';
      this.ctx.font = '10px Inter, sans-serif';
      this.ctx.textAlign = 'center';
      this.ctx.fillText(node.label, node.x, node.y + node.radius + 14);
    });

    requestAnimationFrame(this.animate);
  }
}

let muleNetworkGraph = null;

// =============================================================================
// 6. LIVE NPCI SIMULATED TRANSACTION STREAM
// =============================================================================
const MOCK_BANKS = ['HDFC', 'SBI', 'ICICI', 'Axis', 'PaytmPB', 'Kotak', 'PNB'];
const MOCK_TYPES = ['NORMAL_P2M', 'NORMAL_P2P', 'REFUND_COLLECT_FLAG', 'MULE_HOP_FLAG', 'SCREEN_SHARE_FLAG'];

function initLiveStreamTicker() {
  const tableBody = document.getElementById('liveStreamTableBody');
  if (!tableBody) return;

  setInterval(() => {
    if (!APP_STATE.streamActive) return;

    APP_STATE.streamCounter += Math.floor(Math.random() * 8 + 3);
    const counterEl = document.getElementById('liveStreamCounter');
    if (counterEl) counterEl.innerText = APP_STATE.streamCounter.toLocaleString();

    const isFraud = Math.random() < 0.28;
    const amount = isFraud ? Math.floor(Math.random() * 45000 + 4000) : Math.floor(Math.random() * 2500 + 50);
    const bank = MOCK_BANKS[Math.floor(Math.random() * MOCK_BANKS.length)];
    const lat = Math.floor(Math.random() * 24 + 18);
    const risk = isFraud ? Math.floor(Math.random() * 35 + 65) : Math.floor(Math.random() * 12 + 2);

    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');

    const row = document.createElement('tr');
    row.className = 'new-row';

    const statusBadge = isFraud
      ? `<span class="ticker-tag danger">🛑 COGNITIVE SPEEDBUMP (${risk}%)</span>`
      : `<span class="ticker-tag" style="background:rgba(16,185,129,0.2);color:#34d399">✓ SETTLED (${risk}%)</span>`;

    row.innerHTML = `
      <td>${timeStr}</td>
      <td>TXN_${Math.random().toString(36).substr(2, 7).toUpperCase()}</td>
      <td>₹${amount.toLocaleString()}</td>
      <td>${bank}</td>
      <td>${lat} ms</td>
      <td>${statusBadge}</td>
    `;

    tableBody.insertBefore(row, tableBody.firstChild);

    if (tableBody.children.length > 25) {
      tableBody.removeChild(tableBody.lastChild);
    }
  }, 1200);
}

// =============================================================================
// 7. INITIALIZATION ON DOM READY
// =============================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderScenarioCards();
  syncPhoneUI();
  syncXAIInspector();
  muleNetworkGraph = new MuleNetworkVisualizer('muleNetworkCanvas');
  initLiveStreamTicker();
});
