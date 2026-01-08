import { useEffect, useState } from "react";
import { server } from "../../api/database";
import { NavLink } from "react-router-dom";
import { FaPlus, FaTrash, FaUser, FaEnvelope, FaLink, FaTools, FaStore, FaLock } from "react-icons/fa";

export function AdminPanel() {
    const [clients, setClients] = useState([]);

    useEffect(() => {
        fetch(`${server}/getClients.php`)
            .then((res) => res.json())
            .then((data) => {
                if (data.status === "success") {
                    setClients(data.data);
                }
            });
    }, []);

    const deleteClient = async (client_id) => {
        if (window.confirm("هل أنت متأكد من حذف موقع هذا الزبون؟")) {
            const res = await fetch(`${server}/deleteClient.php`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ client_id }),
            });
            const result = await res.json();
            if (result.status === "success") {
                setClients((prev) => prev.filter((c) => c.client_id !== client_id));
            } else {
                alert("فشل في الحذف");
            }
        }
    };

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="m-0"><FaTools className="me-2" />لوحة إدارة المتاجر</h4>
                <NavLink to={'/add-client'} className="btn btn-success">
                    <FaPlus className="me-2" /> إضافة زبون جديد
                </NavLink>
            </div>

            <div className="table-responsive">
                <table className="table table-bordered table-hover align-middle shadow-sm">
                    <thead className="table-dark text-center">
                        <tr>
                            <th><FaUser /> الاسم</th>
                            <th><FaEnvelope /> البريد</th>
                            <th><FaLink /> الدومين</th>
                            <th><FaStore /> اسم المتجر</th>
                            <th><FaStore /> المتجر</th>
                            <th><FaLock /> لوحة التحكم</th>
                            <th><FaTools /> إجراء</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clients.map((client) => {
                            const domain = client.client_storeName;
                            return (
                                <tr key={client.client_id} className="text-center">
                                    <td>{client.client_name}</td>
                                    <td>{client.client_email}</td>
                                    <td>{client.client_domain}</td>
                                    <td>{domain}</td>
                                    <td>
                                        <a
                                            // href={`http://161.97.104.94/stores/${domain}/ecommerce/`}
                                            href={`http://user-${client.client_id}.mycompanytest.com/`}
                                            className="btn btn-outline-primary btn-sm"
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            زيارة المتجر
                                        </a>
                                    </td>
                                    <td>
                                        <a
                                            // href={`http://161.97.104.94/stores/${domain}/ecommerce_admin/admin-login-$2y$10$VXzSxLHaZqjw37kTBWU53uFjwGO26dH8XGxhtAGvmTymBf9Q.ZS6q`}
                                            href={`http://user-${client.client_id}.mycompanytest.com/admin/admin-login-$2y$10$VXzSxLHaZqjw37kTBWU53uFjwGO26dH8XGxhtAGvmTymBf9Q.ZS6q`}
                                            className="btn btn-outline-secondary btn-sm"
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            دخول لوحة التحكم
                                        </a>
                                    </td>
                                    <td className="d-flex justify-content-evenly">

                                        <NavLink
                                            className="btn btn-sm"
                                            to={`/add-domain?client_id=${client.client_id}`}
                                        >
                                            <FaLink className="me-1" /> ربط الدومين
                                        </NavLink>


                                        <button
                                            className="btn btn-outline-danger btn-sm"
                                            onClick={() => deleteClient(client.client_id)}
                                        >
                                            <FaTrash className="me-1" /> حذف
                                        </button>


                                    </td>
                                </tr>
                            );
                        })}
                        {clients.length === 0 && (
                            <tr>
                                <td colSpan="6" className="text-center text-muted py-3">
                                    لا توجد متاجر حالياً
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
