import React, {useState} from "react";

function SignupForm({ onSignup }) {
    // 3つのステートを定義し、フォーム送信時に実行
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // フォーム送信時に実行
    const handleSubmit = async (e) => {
        // デフォルトのフォーム送信をキャンセル
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await fetch("/api/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    password,
                }),
            });

            const data = await response.json();

            // 登録に失敗した場合
            if (!response.ok) {
                throw new Error(
                    data.message || "ユーザー登録に失敗しました"
                );
            }

            // 登録成功
            onSignup();

        } catch (error) {
            console.error("新規登録エラー：", error);
            setError(error.message || "サーバーとの通信に失敗しました");

        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="signup-input-group">
                <span className="signup-icon">🙎</span>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="お名前"
                    required
                />
            </div>

            <div className="signup-input-group">
                <span className="input-icon">🔒</span>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="パスワード"
                    required
                />
            </div>

            <button type="submit" className="signup" disabled={loading}>
                {loading ? "登録中..." : "新規登録"}
            </button>

            {error && <p>{error}</p>}
        </form>
    );
}

export default SignupForm;