export default function Dashboard({ auth }) {
    return (
        <div className="p-10">
            <h1 className="text-2xl font-bold">Welcome User - {auth.user.name}</h1>
            <p>Ye User ka Dashboard hai. Yahan sirf apne Plot / Saude dikhenge.</p>
        </div>
    );
} 