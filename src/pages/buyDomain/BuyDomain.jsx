import { useEffect, useState } from "react";
import { server } from "../../api/database";
import { FaGlobe, FaUserPlus, FaCreditCard, FaLink } from "react-icons/fa";
import { useSearchParams } from "react-router-dom";
export function BuyDomain() {
    const [clients, setClients] = useState([]);
    const [clientId, setClientId] = useState("");
    const [domain, setDomain] = useState("");
    const [loading, setLoading] = useState(false);
    const [searchParams] = useSearchParams();
    useEffect(() => {
        const idFromQuery = searchParams.get("client_id");
        if (idFromQuery) setClientId(idFromQuery);
    }, [searchParams]);

    useEffect(() => {
        fetch(`${server}/getClients.php`)
            .then(res => res.json())
            .then(data => {
                if (data.status === "success") setClients(data.data);
            });
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!clientId || !domain) {
            alert("❗ اختر زبون وادخل اسم الدومين");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`${server}/buyDomain.php`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ client_id: clientId, domain }),
            });

            const result = await res.json();
            setLoading(false);
            if (result.status === "success") {
                alert("✅ تم شراء وربط الدومين بنجاح!");
                setClientId("");
                setDomain("");
            } else {
                alert("❌ فشل: " + result.message);
            }
        } catch (err) {
            console.error(err);
            setLoading(false);
            alert("❌ خطأ في الاتصال بالخادم");
        }
    };

    return (
        <div className="container py-5">
            <h4 className="mb-4"><FaGlobe className="me-2" /> شراء وربط دومين لمتجر</h4>
            <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
                <div className="mb-3">
                    <label className="form-label"><FaUserPlus className="me-2" /> اختر الزبون</label>
                    <select className="form-select" value={clientId} onChange={(e) => setClientId(e.target.value)} required>
                        <option value="">-- اختر زبون --</option>
                        {clients.map(client => (
                            <option key={client.client_id} value={client.client_id}>
                                {client.client_name} ({client.client_email})
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label className="form-label"><FaLink className="me-2" /> اسم الدومين (مع الامتداد)</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="مثال: mystore.ly"
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                    {loading ? "جارٍ تنفيذ العملية..." : <><FaCreditCard className="me-2" /> شراء وربط الدومين</>}
                </button>
            </form>
        </div>
    );
}
