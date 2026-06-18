"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Receipt, Send, Plus } from "lucide-react";
import { toast } from "sonner";
import { useStores, useCountries, createRefund, useRefunds } from "@/client-lib/api-client";
import { SearchableCountrySelect } from "@/components/SearchableCountrySelect";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const CURRENCIES = ["EUR", "GBP", "USD", "JPY", "CHF", "KRW", "SGD", "THB", "AED", "TRY", "AUD"];

const STATUS_COLORS: Record<string, string> = {
  draft: "bg-gray-100 text-gray-600",
  submitted: "bg-blue-100 text-blue-600",
  processing: "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-600",
  paid: "bg-emerald-100 text-emerald-700",
  rejected: "bg-red-100 text-red-600",
};

export default function RefundsPage() {
  const { data: stores } = useStores();
  const { data: countries } = useCountries();
  const { data: refunds, mutate: refreshRefunds } = useRefunds();

  const [showForm, setShowForm] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedStore, setSelectedStore] = useState("");
  const [purchaseAmount, setPurchaseAmount] = useState("");
  const [currency, setCurrency] = useState("EUR");
  const [fullName, setFullName] = useState("");
  const [passportNumber, setPassportNumber] = useState("");
  const [bankIban, setBankIban] = useState("");
  const [bankSwift, setBankSwift] = useState("");
  const [saving, setSaving] = useState(false);

  const estimatedRefund = purchaseAmount ? (parseFloat(purchaseAmount) * 0.15).toFixed(2) : "0.00";

  const filteredStores = selectedCountry
    ? stores?.filter((s) => s.country_code === selectedCountry) ?? []
    : stores ?? [];

  const selectedStoreObj = stores?.find((s) => s.id === selectedStore);

  const handleSubmit = async () => {
    if (!purchaseAmount || !fullName || !passportNumber || !bankIban) {
      toast.error("Please fill in all required fields");
      return;
    }

    setSaving(true);
    try {
      await createRefund({
        store_id: selectedStore || null,
        store_name: selectedStoreObj?.name || null,
        country_code: selectedCountry || null,
        purchase_amount: parseFloat(purchaseAmount),
        currency,
        estimated_refund: parseFloat(estimatedRefund),
        full_name: fullName,
        passport_number: passportNumber,
        bank_iban: bankIban,
        bank_swift: bankSwift || null,
        passport_country: selectedCountry || null,
      });
      toast.success("Refund request submitted!");
      setShowForm(false);
      setPurchaseAmount("");
      setFullName("");
      setPassportNumber("");
      setBankIban("");
      setBankSwift("");
      await refreshRefunds();
    } catch {
      toast.error("Failed to submit refund request");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between pt-4">
        <div>
          <h1 className="text-3xl font-bold text-amber-500" style={{ fontFamily: "'Georgia', serif" }}>
            Tax Refunds
          </h1>
          <p className="text-muted-foreground mt-1">
            Submit and track your tax refund requests
          </p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-amber-500 text-black hover:bg-amber-600"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Refund
        </Button>
      </div>

      <Separator className="bg-amber-500/10" />

      {/* New Refund Form */}
      {showForm && (
        <Card className="border-amber-500/10">
          <CardHeader>
            <CardTitle className="text-lg text-amber-600 flex items-center gap-2" style={{ fontFamily: "'Georgia', serif" }}>
              <Receipt className="h-5 w-5" />
              New Tax Refund Request
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Country of Purchase *</Label>
                <SearchableCountrySelect
                  countries={countries}
                  value={selectedCountry}
                  onChange={(v) => { setSelectedCountry(v); setSelectedStore(""); }}
                  placeholder="Select country"
                />
              </div>

              <div className="space-y-2">
                <Label>Store</Label>
                <Select value={selectedStore} onValueChange={setSelectedStore}>
                  <SelectTrigger className="border-amber-500/20 bg-background">
                    <SelectValue placeholder={selectedCountry ? "Select store..." : "Pick a country first"} />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredStores.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.name} - {s.city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Purchase Amount *</Label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={purchaseAmount}
                    onChange={(e) => setPurchaseAmount(e.target.value)}
                    className="flex-1 border-amber-500/20"
                  />
                  <Select value={currency} onValueChange={setCurrency}>
                    <SelectTrigger className="w-24 border-amber-500/20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CURRENCIES.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Estimated Refund</Label>
                <div className="h-10 px-3 py-2 rounded-md border border-amber-500/20 bg-amber-50/50 text-amber-700 font-medium flex items-center">
                  ~{estimatedRefund} {currency}
                </div>
              </div>
            </div>

            <Separator className="bg-amber-500/10" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name (as on passport) *</Label>
                <Input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                  className="border-amber-500/20"
                />
              </div>
              <div className="space-y-2">
                <Label>Passport Number *</Label>
                <Input
                  value={passportNumber}
                  onChange={(e) => setPassportNumber(e.target.value)}
                  placeholder="AB123456"
                  className="border-amber-500/20"
                />
              </div>
            </div>

            <Separator className="bg-amber-500/10" />

            <div className="space-y-2">
              <Label className="text-amber-600 font-semibold">Bank Account for Refund</Label>
              <p className="text-xs text-muted-foreground mb-2">
                Your refund will be sent directly to this account — no need to queue at the airport
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>IBAN *</Label>
                <Input
                  value={bankIban}
                  onChange={(e) => setBankIban(e.target.value)}
                  placeholder="GB29NWBK60161331926819"
                  className="border-amber-500/20 font-mono"
                />
              </div>
              <div className="space-y-2">
                <Label>SWIFT/BIC</Label>
                <Input
                  value={bankSwift}
                  onChange={(e) => setBankSwift(e.target.value)}
                  placeholder="NWBKGB2L"
                  className="border-amber-500/20 font-mono"
                />
              </div>
            </div>

            <Button
              onClick={handleSubmit}
              disabled={saving}
              className="w-full bg-amber-500 text-black hover:bg-amber-600 font-medium"
            >
              <Send className="h-4 w-4 mr-2" />
              {saving ? "Submitting..." : "Submit Refund Request"}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              Your refund will be processed via our partner network. Status updates will appear below.
            </p>
            <p className="text-xs text-center text-amber-600 bg-amber-50/50 rounded-md p-2 border border-amber-200/50">
              🔒 Your passport number and bank details are encrypted with AES-256-GCM before being stored.
              We never share your data with third parties beyond what is required for refund processing.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Refund History */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "'Georgia', serif" }}>
          Refund History
        </h2>

        {!refunds || refunds.length === 0 ? (
          <Card className="border-dashed border-amber-500/20">
            <CardContent className="p-12 text-center text-muted-foreground">
              <Receipt className="h-12 w-12 mx-auto mb-4 text-amber-500/30" />
              <p className="text-lg">No refund requests yet</p>
              <p className="text-sm mt-1">Click "New Refund" to submit your first tax refund request</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {refunds.map((refund) => (
              <Card key={refund.id} className="border-amber-500/10 hover:border-amber-500/30 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">
                        {refund.store_name || "Unknown Store"}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {refund.purchase_amount} {refund.currency} · Est. refund ~{refund.estimated_refund} {refund.currency}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {new Date(refund.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_COLORS[refund.status] || "bg-gray-100"}`}>
                      {refund.status.charAt(0).toUpperCase() + refund.status.slice(1)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
