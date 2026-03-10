// // // import React, { useState, useRef } from "react";
// // // import "./loan.css";

// // // function LoanForm() {

// // //   const [aadharUploaded, setAadharUploaded] = useState(false);
// // //   const [ocrLoading, setOcrLoading] = useState(false);
// // //   const [formCompleted, setFormCompleted] = useState(false);

// // //   const recognitionRef = useRef(null);

// // //   const language = "en-US";
// // //   const langKey = "en";

// // //   const [formData, setFormData] = useState({
// // //     name: "",
// // //     age: "",
// // //     income: "",
// // //     loanAmount: "",
// // //     aadharNumber: "",
// // //     dob: "",
// // //     occupation: ""
// // //   });

// // //   const translations = {
// // //     en: {
// // //       title: "Loan Application Form",
// // //       name: "Full Name",
// // //       age: "Age",
// // //       income: "Annual Income",
// // //       loanAmount: "Loan Amount Required",
// // //       aadhar: "Aadhar Number",
// // //       dob: "Date of Birth",
// // //       occupation: "Occupation",
// // //       uploadAadhar: "Upload Aadhar Card",
// // //       submit: "Submit Application",
// // //       askOccupation: "Please say your occupation",
// // //       askIncome: "Please say your annual income",
// // //       askLoan: "Please say required loan amount",
// // //       success: "Loan application submitted successfully",
// // //       ocrProcessing: "Processing Aadhar card..."
// // //     }
// // //   };

// // //   /* ================= AGE CALCULATION ================= */

// // //   const calculateAge = (dob) => {

// // //     if (!dob) return "";

// // //     try {

// // //       const parts = dob.split("/");
// // //       const birthDate = new Date(parts[2], parts[1] - 1, parts[0]);
// // //       const today = new Date();

// // //       let age = today.getFullYear() - birthDate.getFullYear();
// // //       const m = today.getMonth() - birthDate.getMonth();

// // //       if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
// // //         age--;
// // //       }

// // //       return age.toString();

// // //     } catch {
// // //       return "";
// // //     }

// // //   };

// // //   /* ================= OCR API CALL ================= */

// // //   const handleAadharUpload = async (e) => {

// // //     const file = e.target.files[0];
// // //     if (!file) return;

// // //     setOcrLoading(true);

// // //     try {

// // //       const formDataUpload = new FormData();
// // //       formDataUpload.append("image", file);

// // //       const res = await fetch("http://localhost:5000/ocr", {
// // //         method: "POST",
// // //         body: formDataUpload
// // //       });

// // //       const data = await res.json();

// // //       const age = calculateAge(data.dob);

// // //       setFormData(prev => ({
// // //         ...prev,
// // //         name: data.name,
// // //         dob: data.dob,
// // //         aadharNumber: data.aadhar,
// // //         age: age
// // //       }));

// // //       setAadharUploaded(true);

// // //       // Start voice flow automatically
// // //       setTimeout(() => {
// // //         startVoiceAssistant();
// // //       }, 800);

// // //     } catch (error) {

// // //       console.error("OCR error:", error);
// // //       alert("Failed to process Aadhaar");

// // //     } finally {

// // //       setOcrLoading(false);

// // //     }

// // //   };

// // //   /* ================= SPEAK ================= */

// // //   const speak = (text, lang = language, callback) => {

// // //     const utterance = new SpeechSynthesisUtterance(text);
// // //     utterance.lang = lang;

// // //     utterance.onend = () => {
// // //       if (callback) callback();
// // //     };

// // //     window.speechSynthesis.cancel();
// // //     window.speechSynthesis.speak(utterance);

// // //   };

// // //   /* ================= SPEECH RECOGNITION ================= */

// // //   const startRecognition = (lang, callback) => {

// // //     const SpeechRecognition =
// // //       window.SpeechRecognition || window.webkitSpeechRecognition;

// // //     if (!SpeechRecognition) {
// // //       alert("Speech recognition not supported");
// // //       return;
// // //     }

// // //     const recognition = new SpeechRecognition();
// // //     recognition.lang = lang;

// // //     recognition.start();

// // //     recognitionRef.current = recognition;

// // //     recognition.onresult = (event) => {

// // //       const text = event.results[0][0].transcript.toLowerCase();
// // //       callback(text);

// // //     };

// // //   };

// // //   /* ================= VOICE FLOW ================= */

// // //   const startVoiceAssistant = () => {

// // //     const t = translations[langKey];

// // //     speak(t.askOccupation, language, () => {

// // //       startRecognition(language, (occupation) => {

// // //         setFormData(prev => ({ ...prev, occupation }));

// // //         speak(t.askIncome, language, () => {

// // //           startRecognition(language, (income) => {

// // //             setFormData(prev => ({ ...prev, income }));

// // //             speak(t.askLoan, language, () => {

// // //               startRecognition(language, (loan) => {

// // //                 setFormData(prev => ({
// // //                   ...prev,
// // //                   loanAmount: loan
// // //                 }));

// // //                 setFormCompleted(true);

// // //               });

// // //             });

// // //           });

// // //         });

// // //       });

// // //     });

// // //   };

// // //   /* ================= SUBMIT ================= */

// // //   const handleSubmit = (e) => {

// // //     e.preventDefault();

// // //     const message = "Loan application submitted successfully!";
// // //     speak(message, language);

// // //     alert(message);

// // //   };

// // //   const t = translations[langKey];

// // //   return (

// // //     <div className="loan-container">

// // //       <form className="loan-form" onSubmit={handleSubmit}>

// // //         <h1>{t.title}</h1>

// // //         {!aadharUploaded && (
// // //           <div className="input-group">
// // //             <label>{t.uploadAadhar}</label>
// // //             <input
// // //               type="file"
// // //               accept="image/*"
// // //               onChange={handleAadharUpload}
// // //               disabled={ocrLoading}
// // //             />
// // //             {ocrLoading && <p>{t.ocrProcessing}</p>}
// // //           </div>
// // //         )}

// // //         <div className="input-group">
// // //           <label>{t.aadhar}</label>
// // //           <input value={formData.aadharNumber} readOnly />
// // //         </div>

// // //         <div className="input-group">
// // //           <label>{t.name}</label>
// // //           <input value={formData.name} readOnly />
// // //         </div>

// // //         <div className="input-group">
// // //           <label>{t.dob}</label>
// // //           <input value={formData.dob} readOnly />
// // //         </div>

// // //         <div className="input-group">
// // //           <label>{t.age}</label>
// // //           <input value={formData.age} readOnly />
// // //         </div>

// // //         <div className="input-group">
// // //           <label>{t.occupation}</label>
// // //           <input value={formData.occupation} readOnly />
// // //         </div>

// // //         <div className="input-group">
// // //           <label>{t.income}</label>
// // //           <input value={formData.income} readOnly />
// // //         </div>

// // //         <div className="input-group">
// // //           <label>{t.loanAmount}</label>
// // //           <input value={formData.loanAmount} readOnly />
// // //         </div>

// // //         {formCompleted && (
// // //           <button className="submit-btn">{t.submit}</button>
// // //         )}

// // //       </form>

// // //     </div>

// // //   );

// // // }

// // // export default LoanForm;
// // import React, { useState, useRef } from "react";
// // import Tesseract from "tesseract.js";
// // import "./loan.css";

// // function LoanForm() {

// //   const [aadharUploaded, setAadharUploaded] = useState(false);
// //   const [ocrLoading, setOcrLoading] = useState(false);
// //   const [formCompleted, setFormCompleted] = useState(false);

// //   const language = "en-US";
// //   const langKey = "en";

// //   const recognitionRef = useRef(null);

// //   const [formData, setFormData] = useState({
// //     name: "",
// //     age: "",
// //     income: "",
// //     loanAmount: "",
// //     aadharNumber: "",
// //     dob: "",
// //     occupation: "",
// //   });

// //   const translations = {
// //     en: {
// //       title: "Loan Application Form",
// //       name: "Full Name",
// //       age: "Age",
// //       income: "Annual Income",
// //       loanAmount: "Loan Amount Required",
// //       aadhar: "Aadhar Number",
// //       dob: "Date of Birth",
// //       occupation: "Occupation",
// //       uploadAadhar: "Upload Aadhar Card",
// //       submit: "Submit Application",
// //       askOccupation: "Please say your occupation",
// //       askIncome: "Please say your annual income",
// //       askLoan: "Please say required loan amount",
// //       success: "Loan application submitted successfully",
// //       ocrProcessing: "Processing Aadhar card...",
// //     }
// //   };

// //   /* ================= AGE CALCULATION ================= */

// //   const calculateAge = (dob) => {

// //     if (!dob || dob === "DOB not detected") return "";

// //     try {

// //       const parts = dob.split("/");
// //       if (parts.length !== 3) return "";

// //       const day = parseInt(parts[0]);
// //       const month = parseInt(parts[1]);
// //       const year = parseInt(parts[2]);

// //       const birthDate = new Date(year, month - 1, day);
// //       const today = new Date();

// //       let age = today.getFullYear() - birthDate.getFullYear();

// //       const m = today.getMonth() - birthDate.getMonth();

// //       if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
// //         age--;
// //       }

// //       return age.toString();

// //     } catch {
// //       return "";
// //     }

// //   };

// //   /* ================= AADHAAR OCR ================= */

// //   const handleAadharUpload = async (event) => {

// //     const file = event.target.files[0];
// //     if (!file) return;

// //     setOcrLoading(true);

// //     try {

// //       const { data: { text } } = await Tesseract.recognize(
// //         file,
// //         "eng",
// //         {
// //           tessedit_pageseg_mode: 6
// //         }
// //       );

// //       console.log("OCR RESULT:\n", text);

// //       const lines = text
// //         .split("\n")
// //         .map(l => l.trim())
// //         .filter(l => l.length > 0);

// //       let name = "";
// //       let dob = "";
// //       let dobIndex = -1;
// //       let aadharNumber = "";

// //       /* ================= AADHAAR NUMBER ================= */

// //       const aadharMatch = text.match(/\b\d{4}\s?\d{4}\s?\d{4}\b/);

// //       if (aadharMatch) {
// //         aadharNumber = aadharMatch[0].replace(/\s/g, "");
// //       }

// //       /* ================= DOB ================= */

// //       for (let i = 0; i < lines.length; i++) {

// //         const match = lines[i].match(/\d{1,2}\s*[\/-]\s*\d{1,2}\s*[\/-]\s*\d{4}/);

// //         if (match) {

// //           dob = match[0].replace(/\s/g, "");
// //           dobIndex = i;
// //           break;

// //         }

// //       }

// //       /* ================= NAME ================= */

// //       if (dobIndex > 0) {

// //         name = lines[dobIndex - 1]
// //           .replace(/[^A-Za-z\s]/g, "")
// //           .replace(/\s+/g, " ")
// //           .trim();

// //       }

// //       /* ===== fallback if OCR misreads ===== */

// //       if (name.length < 3) {

// //         for (let line of lines) {

// //           const cleaned = line
// //             .replace(/[^A-Za-z\s]/g, "")
// //             .trim();

// //           if (
// //             cleaned.length > 5 &&
// //             cleaned.length < 40 &&
// //             cleaned.split(" ").length >= 2 &&
// //             !cleaned.toUpperCase().includes("INDIA") &&
// //             !cleaned.toUpperCase().includes("GOVERNMENT") &&
// //             !cleaned.toUpperCase().includes("DOB") &&
// //             !cleaned.toUpperCase().includes("MALE") &&
// //             !cleaned.toUpperCase().includes("FEMALE")
// //           ) {

// //             name = cleaned;
// //             break;

// //           }

// //         }

// //       }

// //       if (!name) name = "Name not detected";
// //       if (!dob) dob = "DOB not detected";

// //       const age = calculateAge(dob);

// //       setFormData(prev => ({
// //         ...prev,
// //         aadharNumber,
// //         name,
// //         dob,
// //         age
// //       }));

// //       setAadharUploaded(true);

// //       setTimeout(() => {
// //         startVoiceAssistant();
// //       }, 1000);

// //     } catch (error) {

// //       console.error("OCR Error:", error);
// //       alert("Error processing Aadhar card");

// //     } finally {

// //       setOcrLoading(false);

// //     }

// //   };

// //   /* ================= SPEAK ================= */

// //   const speak = (text, lang = language, callback) => {

// //     const utterance = new SpeechSynthesisUtterance(text);
// //     utterance.lang = lang;

// //     utterance.onend = () => {
// //       if (callback) callback();
// //     };

// //     window.speechSynthesis.cancel();
// //     window.speechSynthesis.speak(utterance);
// //   };

// //   /* ================= SPEECH RECOGNITION ================= */

// //   const startRecognition = (lang, callback) => {

// //     const SpeechRecognition =
// //       window.SpeechRecognition || window.webkitSpeechRecognition;

// //     if (!SpeechRecognition) {
// //       alert("Speech recognition not supported");
// //       return;
// //     }

// //     const recognition = new SpeechRecognition();
// //     recognition.lang = lang;
// //     recognition.start();

// //     recognitionRef.current = recognition;

// //     recognition.onresult = (event) => {

// //       const text = event.results[0][0].transcript.toLowerCase();
// //       callback(text);

// //     };

// //   };

// //   /* ================= VOICE FLOW ================= */

// //   const startVoiceAssistant = () => {

// //     const t = translations[langKey];

// //     speak(t.askOccupation, language, () => {

// //       startRecognition(language, (occupation) => {

// //         setFormData(prev => ({ ...prev, occupation }));

// //         speak(t.askIncome, language, () => {

// //           startRecognition(language, (income) => {

// //             setFormData(prev => ({ ...prev, income }));

// //             speak(t.askLoan, language, () => {

// //               startRecognition(language, (loan) => {

// //                 setFormData(prev => ({
// //                   ...prev,
// //                   loanAmount: loan
// //                 }));

// //                 setFormCompleted(true);

// //               });

// //             });

// //           });

// //         });

// //       });

// //     });

// //   };

// //   /* ================= SUBMIT ================= */

// //   const handleSubmit = (e) => {

// //     e.preventDefault();

// //     const message = "Loan application submitted successfully!";
// //     speak(message, language);

// //     alert(message);

// //   };

// //   const t = translations[langKey];

// //   return (

// //     <div className="loan-container">

// //       <form className="loan-form" onSubmit={handleSubmit}>

// //         <h1>{t.title}</h1>

// //         {!aadharUploaded && (
// //           <div className="input-group">
// //             <label>{t.uploadAadhar}</label>
// //             <input
// //               type="file"
// //               accept="image/*"
// //               onChange={handleAadharUpload}
// //               disabled={ocrLoading}
// //             />
// //             {ocrLoading && <p>{t.ocrProcessing}</p>}
// //           </div>
// //         )}

// //         <div className="input-group">
// //           <label>{t.aadhar}</label>
// //           <input value={formData.aadharNumber} readOnly />
// //         </div>

// //         <div className="input-group">
// //           <label>{t.name}</label>
// //           <input value={formData.name} readOnly />
// //         </div>

// //         <div className="input-group">
// //           <label>{t.dob}</label>
// //           <input value={formData.dob} readOnly />
// //         </div>

// //         <div className="input-group">
// //           <label>{t.age}</label>
// //           <input value={formData.age} readOnly />
// //         </div>

// //         <div className="input-group">
// //           <label>{t.occupation}</label>
// //           <input value={formData.occupation} readOnly />
// //         </div>

// //         <div className="input-group">
// //           <label>{t.income}</label>
// //           <input value={formData.income} readOnly />
// //         </div>

// //         <div className="input-group">
// //           <label>{t.loanAmount}</label>
// //           <input value={formData.loanAmount} readOnly />
// //         </div>

// //         {formCompleted && (
// //           <button className="submit-btn">{t.submit}</button>
// //         )}

// //       </form>

// //     </div>
// //   );
// // }

// // export default LoanForm;
// import React, { useState, useRef } from "react";

// function LoanForm() {

//   const recognitionRef = useRef(null);

//   const [formData, setFormData] = useState({
//     name: "",
//     dob: "",
//     aadhar: "",
//     occupation: "",
//     income: "",
//     loanAmount: ""
//   });

//   const [aadharUploaded, setAadharUploaded] = useState(false);

//   const language = "en-US";

//   /* ================= OCR ================= */

//   const handleAadharUpload = async (e) => {

//     const file = e.target.files[0];

//     const form = new FormData();
//     form.append("image", file);

//     const res = await fetch("http://localhost:5000/ocr", {
//       method: "POST",
//       body: form
//     });

//     const data = await res.json();

//     setFormData(prev => ({
//       ...prev,
//       name: data.name,
//       dob: data.dob,
//       aadhar: data.aadhar
//     }));

//     setAadharUploaded(true);

//     startVoiceAssistant();

//   };

//   /* ================= SPEECH ================= */

//   const speak = (text, callback) => {

//     const utterance = new SpeechSynthesisUtterance(text);

//     utterance.onend = () => {
//       if (callback) callback();
//     };

//     speechSynthesis.speak(utterance);

//   };

//   /* ================= RECOGNITION ================= */

//   const startRecognition = (callback) => {

//     const SpeechRecognition =
//       window.SpeechRecognition || window.webkitSpeechRecognition;

//     const recognition = new SpeechRecognition();

//     recognition.lang = language;
//     recognition.start();

//     recognitionRef.current = recognition;

//     recognition.onresult = (event) => {

//       const text = event.results[0][0].transcript;
//       callback(text);

//     };

//   };

//   /* ================= VOICE FLOW ================= */

//   const startVoiceAssistant = () => {

//     speak("Please say your occupation", () => {

//       startRecognition((occupation) => {

//         setFormData(prev => ({ ...prev, occupation }));

//         speak("Please say your income", () => {

//           startRecognition((income) => {

//             setFormData(prev => ({ ...prev, income }));

//             speak("Please say loan amount", () => {

//               startRecognition((loanAmount) => {

//                 setFormData(prev => ({
//                   ...prev,
//                   loanAmount
//                 }));

//               });

//             });

//           });

//         });

//       });

//     });

//   };

//   /* ================= SUBMIT ================= */

//   const handleSubmit = (e) => {

//     e.preventDefault();

//     alert("Loan application submitted");

//   };

//   return (

//     <div>

//       <h2>Loan Application Form</h2>

//       {!aadharUploaded && (
//         <input type="file" onChange={handleAadharUpload}/>
//       )}

//       <form onSubmit={handleSubmit}>

//         <p>Name</p>
//         <input value={formData.name} readOnly/>

//         <p>DOB</p>
//         <input value={formData.dob} readOnly/>

//         <p>Aadhaar</p>
//         <input value={formData.aadhar} readOnly/>

//         <p>Occupation</p>
//         <input value={formData.occupation} readOnly/>

//         <p>Income</p>
//         <input value={formData.income} readOnly/>

//         <p>Loan Amount</p>
//         <input value={formData.loanAmount} readOnly/>

//         <br/><br/>

//         <button type="submit">Submit</button>

//       </form>

//     </div>

//   );

// }

// export default LoanForm;

import React, { useState, useRef } from "react";
import "./loan.css";

function LoanForm() {

  const recognitionRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    aadhar: "",
    occupation: "",
    income: "",
    loanAmount: ""
  });

  const [uploaded, setUploaded] = useState(false);

  const language = "en-US";

  /* ================= OCR ================= */

  const handleUpload = async (e) => {

    const file = e.target.files[0];

    const form = new FormData();
    form.append("image", file);

    try {
      const res = await fetch("http://localhost:5000/ocr", {
        method: "POST",
        body: form
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      console.log("OCR response:", data, JSON.stringify(data));

      // show a quick alert for debugging
      if (!data.name && !data.dob) {
        alert("OCR returned no name/DOB; check backend logs and image quality");
      }

      setFormData(prev => ({
        ...prev,
        name: data.name,
        dob: data.dob,
        aadhar: data.aadhar
      }));

      setUploaded(true);

      startVoiceAssistant();
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to process Aadhar card: " + error.message);
    }

  };

  /* ================= SPEAK ================= */

  const speak = (text, callback) => {

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.onend = () => {
      if (callback) callback();
    };

    window.speechSynthesis.speak(utterance);

  };

  /* ================= RECOGNITION ================= */

  const startRecognition = (callback) => {

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();

    recognition.lang = language;

    recognition.start();

    recognitionRef.current = recognition;

    recognition.onresult = (event) => {

      const text = event.results[0][0].transcript;
      callback(text);

    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      alert("Speech recognition failed: " + event.error);
    };

  };

  /* ================= VOICE FLOW ================= */

  const startVoiceAssistant = () => {

    speak("Please say your occupation", () => {

      startRecognition((occupation) => {

        setFormData(prev => ({ ...prev, occupation }));

        speak("Please say your income", () => {

          startRecognition((income) => {

            setFormData(prev => ({ ...prev, income }));

            speak("Please say loan amount", () => {

              startRecognition((loanAmount) => {

                setFormData(prev => ({
                  ...prev,
                  loanAmount
                }));

              });

            });

          });

        });

      });

    });

  };

  return (
    <div className="loan-container">
      <div className="loan-card">
        <h2 className="loan-title">Loan Application</h2>
        
        {!uploaded && (
          <div className="input-group">
            <label className="input-label">Upload Aadhaar Card</label>
            <input type="file" onChange={handleUpload} className="file-input" />
          </div>
        )}

        <div className="input-group">
          <label className="input-label">Full Name</label>
          <input 
            type="text" 
            value={formData.name} 
            placeholder="Name" 
            readOnly 
            className="loan-input"
          />
        </div>

        <div className="input-group">
          <label className="input-label">Date of Birth</label>
          <input 
            type="text" 
            value={formData.dob} 
            placeholder="DOB" 
            readOnly 
            className="loan-input"
          />
        </div>

        <div className="input-group">
          <label className="input-label">Aadhaar Number</label>
          <input 
            type="text" 
            value={formData.aadhar} 
            placeholder="Aadhaar" 
            readOnly 
            className="loan-input"
          />
        </div>

        <div className="input-group">
          <label className="input-label">Occupation</label>
          <input 
            type="text" 
            value={formData.occupation} 
            placeholder="Occupation" 
            readOnly 
            className="loan-input"
          />
        </div>

        <div className="input-group">
          <label className="input-label">Annual Income</label>
          <input 
            type="text" 
            value={formData.income} 
            placeholder="Income" 
            readOnly 
            className="loan-input"
          />
        </div>

        <div className="input-group">
          <label className="input-label">Loan Amount</label>
          <input 
            type="text" 
            value={formData.loanAmount} 
            placeholder="Loan Amount" 
            readOnly 
            className="loan-input"
          />
        </div>

        <button className="submit-btn">Submit Application</button>
      </div>
    </div>
  );

}

export default LoanForm;