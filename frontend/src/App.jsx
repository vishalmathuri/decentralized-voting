import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, ABI } from "./contract";

function App() {
  const [account, setAccount] = useState("");
  const [owner, setOwner] = useState("");
  const [contract, setContract] = useState(null);
  const [description, setDescription] = useState("");
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(false);

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("Please install MetaMask");
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);

      await provider.send("eth_requestAccounts", []);

      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      const votingContract = new ethers.Contract(
        CONTRACT_ADDRESS,
        ABI,
        signer
      );

      const ownerAddress = await votingContract.owner();

      setOwner(ownerAddress);
      setAccount(address);
      setContract(votingContract);

      await loadProposals(votingContract);
    } catch (error) {
      console.error(error);
    }
  };

  const loadProposals = async (contractInstance) => {
    try {
      const count = Number(
        await contractInstance.proposalCount()
      );

      const data = [];

      for (let i = 1; i <= count; i++) {
        const proposal =
          await contractInstance.getProposal(i);

        data.push({
          id: Number(proposal[0]),
          description: proposal[1],
          votes: Number(proposal[2]),
          active: proposal[3],
        });
      }

      setProposals(data);
    } catch (error) {
      console.error(error);
    }
  };

  const createProposal = async () => {
    if (!description.trim()) return;

    try {
      setLoading(true);

      const tx =
        await contract.createProposal(description);

      await tx.wait();

      setDescription("");

      await loadProposals(contract);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const vote = async (id) => {
    try {
      setLoading(true);

      const tx = await contract.vote(id);

      await tx.wait();

      await loadProposals(contract);
    } catch (error) {
      alert(error.reason || error.message);
    } finally {
      setLoading(false);
    }
  };

  const closeProposal = async (id) => {
    try {
      setLoading(true);

      const tx =
        await contract.closeProposal(id);

      await tx.wait();

      await loadProposals(contract);
    } catch (error) {
      alert(error.reason || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (window.ethereum) {
      connectWallet();
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-slate-900 mb-3">
            🗳️ Governance Dashboard
          </h1>

          <p className="text-slate-600 text-lg">
            Ethereum Sepolia Voting DApp
          </p>
        </div>

        {/* Wallet */}
        <div className="bg-white rounded-3xl shadow-md border border-slate-200 p-6 mb-8">
          {account ? (
            <>
              <p className="text-slate-500 text-sm">
                Connected Wallet
              </p>

              <p className="text-xl font-semibold text-slate-900 mt-2">
                {account.slice(0, 6)}...
                {account.slice(-4)}
              </p>
            </>
          ) : (
            <button
              onClick={connectWallet}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Connect MetaMask
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">

          <div className="bg-white rounded-3xl shadow-md border border-slate-200 p-6">
            <p className="text-slate-500">
              Total Proposals
            </p>

            <h2 className="text-4xl font-bold text-slate-900 mt-2">
              {proposals.length}
            </h2>
          </div>

          <div className="bg-white rounded-3xl shadow-md border border-slate-200 p-6">
            <p className="text-slate-500">
              Network
            </p>

            <h2 className="text-4xl font-bold text-slate-900 mt-2">
              Sepolia
            </h2>
          </div>

        </div>

        {/* Create Proposal */}
        <div className="bg-white rounded-3xl shadow-md border border-slate-200 p-6 mb-10">
          <h2 className="text-2xl font-bold text-slate-900 mb-5">
            Create Proposal
          </h2>

          <div className="flex flex-col md:flex-row gap-3">

            <input
              type="text"
              placeholder="Enter proposal description..."
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              className="flex-1 border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              onClick={createProposal}
              disabled={loading}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Create
            </button>

          </div>
        </div>

        {/* Proposals */}
        <h2 className="text-3xl font-bold text-slate-900 mb-6">
          Proposals
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {proposals.map((proposal) => (
            <div
              key={proposal.id}
              className="bg-white rounded-3xl shadow-md border border-slate-200 p-8 hover:shadow-lg transition"
            >
              <div className="flex justify-between items-center mb-5">

                <h3 className="text-xl font-bold text-slate-900">
                  Proposal #{proposal.id}
                </h3>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold text-white ${
                    proposal.active
                      ? "bg-emerald-500"
                      : "bg-red-500"
                  }`}
                >
                  {proposal.active
                    ? "ACTIVE"
                    : "CLOSED"}
                </span>

              </div>

              <p className="text-slate-700 mb-6">
                {proposal.description}
              </p>

              <div className="text-center mb-6">
                <div className="text-5xl font-bold text-slate-900">
                  {proposal.votes}
                </div>

                <div className="text-slate-500">
                  Votes Cast
                </div>
              </div>

              {proposal.active && (
                <div className="flex gap-3">

                  <button
                    onClick={() =>
                      vote(proposal.id)
                    }
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold"
                  >
                    Vote
                  </button>

                  {account &&
                    owner &&
                    account.toLowerCase() ===
                      owner.toLowerCase() && (
                      <button
                        onClick={() =>
                          closeProposal(
                            proposal.id
                          )
                        }
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold"
                      >
                        Close
                      </button>
                    )}

                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-slate-500">
          Built with Solidity • Hardhat • React • Ethers.js
        </div>

      </div>
    </div>
  );
}

export default App;