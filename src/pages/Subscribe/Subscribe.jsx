import { useState } from "react";
import { FaUser, FaEnvelope, FaLink, FaStore, FaSpinner } from "react-icons/fa";
import { server } from "../../api/database";

export function Subscribe() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [storeName, setStoreName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return; // منع التكرار

    setLoading(true);
    try {
      const response = await fetch(`${server}/subscribe.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, storeName }),
      });

      const result = await response.json();
      console.log(result);

      if (result.status === "success") {
        alert("تم انشاء الموقع بنجاح");
        setName("");
        setEmail("");
        setStoreName("");
      } else {
        alert("❌ فشل في إرسال الطلب: " + result.message);
      }
    } catch (err) {
      alert("❌ حدث خطأ أثناء الإرسال");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5" style={{ paddingTop: "90px" }}>
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow rounded-4 border-0 p-4">
            <h4 className="text-center mb-4 text-primary">
              <FaStore className="me-2" />
              احصل على متجرك الإلكتروني الآن
            </h4>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-bold">
                  <FaUser className="me-2" />
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="مثال: محمد أحمد"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">
                  <FaEnvelope className="me-2" />
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="example@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">
                  <FaLink className="me-2" />
                  اسم المتجر
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="مثال: mystore123"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100 mt-3 rounded-pill fw-bold"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <FaSpinner className="me-2 fa-spin spin" />
                    جارٍ التسجيل...
                  </>
                ) : (
                  "تسجيل"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
