import csv
import os
import sqlite3
import tkinter as tk
from datetime import date
from pathlib import Path
from tkinter import filedialog, messagebox, ttk

APP_NAME = "Softora Business Suite"
DATA_DIR = Path(os.environ.get("LOCALAPPDATA", str(Path.home()))) / "Softora"
DATA_DIR.mkdir(parents=True, exist_ok=True)
DB_PATH = DATA_DIR / "softora_business.db"

MODULES = {
    "Stockroom": {
        "table": "stockroom",
        "fields": [("item", "Item name"), ("sku", "SKU / code"), ("quantity", "Quantity"), ("reorder_level", "Low-stock level"), ("unit_price", "Unit price (₹)")],
        "numeric": {"quantity", "reorder_level", "unit_price"},
    },
    "Duebook": {
        "table": "duebook",
        "fields": [("customer", "Customer name"), ("phone", "Phone (optional)"), ("amount_due", "Amount due (₹)"), ("last_payment", "Last payment date"), ("notes", "Notes")],
        "numeric": {"amount_due"},
    },
    "Daymark": {
        "table": "daymark",
        "fields": [("entry_date", "Date (YYYY-MM-DD)"), ("entry_type", "Type: Sale or Expense"), ("category", "Category"), ("amount", "Amount (₹)"), ("notes", "Notes")],
        "numeric": {"amount"},
    },
    "Supplier Manager": {
        "table": "suppliers",
        "fields": [("supplier", "Supplier name"), ("contact", "Contact person"), ("phone", "Phone"), ("email", "Email"), ("notes", "Notes")],
        "numeric": set(),
    },
    "Order Manager": {
        "table": "orders",
        "fields": [("order_ref", "Order ID"), ("customer", "Customer"), ("item", "Item / description"), ("quantity", "Quantity"), ("total", "Order total (₹)"), ("status", "Status"), ("order_date", "Date (YYYY-MM-DD)")],
        "numeric": {"quantity", "total"},
    },
    "InvoiceLite": {"table": "invoices", "fields": [("invoice_no", "Invoice number"), ("customer", "Customer"), ("invoice_date", "Date (YYYY-MM-DD)"), ("subtotal", "Subtotal (₹)"), ("tax", "Tax (₹)"), ("total", "Total (₹)"), ("status", "Status: Draft / Sent / Paid")], "numeric": {"subtotal", "tax", "total"}},
    "ExpenseTrack": {"table": "expenses", "fields": [("expense_date", "Date (YYYY-MM-DD)"), ("category", "Category"), ("description", "Description"), ("amount", "Amount (₹)"), ("payment_method", "Payment method"), ("notes", "Notes")], "numeric": {"amount"}},
    "CustomerBook": {"table": "customers", "fields": [("customer", "Customer name"), ("phone", "Phone"), ("email", "Email"), ("address", "Address"), ("notes", "Notes")], "numeric": set()},
    "QuoteDesk": {"table": "quotes", "fields": [("quote_no", "Quote number"), ("customer", "Customer"), ("quote_date", "Date (YYYY-MM-DD)"), ("description", "Work / items"), ("amount", "Quoted amount (₹)"), ("status", "Status: Draft / Sent / Accepted")], "numeric": {"amount"}},
    "ServiceDesk": {"table": "service_jobs", "fields": [("job_no", "Job / ticket number"), ("customer", "Customer"), ("device_or_service", "Device / service"), ("received_date", "Received date (YYYY-MM-DD)"), ("due_date", "Due date (YYYY-MM-DD)"), ("status", "Status"), ("charge", "Charge (₹)"), ("notes", "Notes")], "numeric": {"charge"}},
}

def connect():
    db = sqlite3.connect(DB_PATH)
    db.execute("""CREATE TABLE IF NOT EXISTS stockroom (
        id INTEGER PRIMARY KEY, item TEXT NOT NULL, sku TEXT, quantity REAL DEFAULT 0,
        reorder_level REAL DEFAULT 0, unit_price REAL DEFAULT 0, created_at TEXT DEFAULT CURRENT_TIMESTAMP)""")
    db.execute("""CREATE TABLE IF NOT EXISTS duebook (
        id INTEGER PRIMARY KEY, customer TEXT NOT NULL, phone TEXT, amount_due REAL DEFAULT 0,
        last_payment TEXT, notes TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP)""")
    db.execute("""CREATE TABLE IF NOT EXISTS daymark (
        id INTEGER PRIMARY KEY, entry_date TEXT NOT NULL, entry_type TEXT NOT NULL,
        category TEXT, amount REAL DEFAULT 0, notes TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP)""")
    db.execute("""CREATE TABLE IF NOT EXISTS suppliers (
        id INTEGER PRIMARY KEY, supplier TEXT NOT NULL, contact TEXT, phone TEXT, email TEXT,
        notes TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP)""")
    db.execute("""CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY, order_ref TEXT, customer TEXT NOT NULL, item TEXT,
        quantity REAL DEFAULT 1, total REAL DEFAULT 0, status TEXT DEFAULT 'New',
        order_date TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP)""")
    db.execute("""CREATE TABLE IF NOT EXISTS invoices (id INTEGER PRIMARY KEY, invoice_no TEXT NOT NULL, customer TEXT NOT NULL, invoice_date TEXT, subtotal REAL DEFAULT 0, tax REAL DEFAULT 0, total REAL DEFAULT 0, status TEXT DEFAULT 'Draft', created_at TEXT DEFAULT CURRENT_TIMESTAMP)""")
    db.execute("""CREATE TABLE IF NOT EXISTS expenses (id INTEGER PRIMARY KEY, expense_date TEXT NOT NULL, category TEXT, description TEXT, amount REAL DEFAULT 0, payment_method TEXT, notes TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP)""")
    db.execute("""CREATE TABLE IF NOT EXISTS customers (id INTEGER PRIMARY KEY, customer TEXT NOT NULL, phone TEXT, email TEXT, address TEXT, notes TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP)""")
    db.execute("""CREATE TABLE IF NOT EXISTS quotes (id INTEGER PRIMARY KEY, quote_no TEXT NOT NULL, customer TEXT NOT NULL, quote_date TEXT, description TEXT, amount REAL DEFAULT 0, status TEXT DEFAULT 'Draft', created_at TEXT DEFAULT CURRENT_TIMESTAMP)""")
    db.execute("""CREATE TABLE IF NOT EXISTS service_jobs (id INTEGER PRIMARY KEY, job_no TEXT NOT NULL, customer TEXT NOT NULL, device_or_service TEXT, received_date TEXT, due_date TEXT, status TEXT, charge REAL DEFAULT 0, notes TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP)""")
    db.commit()
    return db

class RecordDialog(tk.Toplevel):
    def __init__(self, parent, module, values=None):
        super().__init__(parent)
        self.title(("Edit " if values else "Add ") + module)
        self.resizable(False, False)
        self.result = None
        self.config_data = MODULES[module]
        self.entries = {}
        self.transient(parent)
        self.grab_set()
        outer = ttk.Frame(self, padding=18)
        outer.pack(fill="both", expand=True)
        for row, (key, label) in enumerate(self.config_data["fields"]):
            ttk.Label(outer, text=label).grid(row=row, column=0, sticky="w", pady=6, padx=(0, 16))
            entry = ttk.Entry(outer, width=38)
            entry.grid(row=row, column=1, sticky="ew", pady=6)
            if values:
                entry.insert(0, str(values.get(key, "")))
            elif key in ("entry_date", "order_date", "invoice_date", "expense_date", "quote_date", "received_date", "due_date"):
                entry.insert(0, date.today().isoformat())
            elif key == "entry_type":
                entry.insert(0, "Sale")
            elif key == "status":
                entry.insert(0, "New")
            self.entries[key] = entry
        buttons = ttk.Frame(outer)
        buttons.grid(row=len(self.config_data["fields"]), column=0, columnspan=2, sticky="e", pady=(15, 0))
        ttk.Button(buttons, text="Cancel", command=self.destroy).pack(side="right", padx=(8, 0))
        ttk.Button(buttons, text="Save record", command=self.save).pack(side="right")
        self.bind("<Return>", lambda _event: self.save())
        self.update_idletasks()
        self.geometry(f"+{parent.winfo_rootx()+80}+{parent.winfo_rooty()+60}")

    def save(self):
        data = {key: entry.get().strip() for key, entry in self.entries.items()}
        first_key = self.config_data["fields"][0][0]
        if not data[first_key]:
            messagebox.showerror("Missing information", "Please fill in the first required field.", parent=self)
            return
        for key in self.config_data["numeric"]:
            if data[key]:
                try:
                    number = float(data[key].replace(",", ""))
                    if number < 0:
                        raise ValueError()
                    data[key] = str(number)
                except ValueError:
                    messagebox.showerror("Invalid number", f"{dict(self.config_data['fields'])[key]} must be a non-negative number.", parent=self)
                    return
            else:
                data[key] = "0"
        if "entry_date" in data and data["entry_date"]:
            try: date.fromisoformat(data["entry_date"])
            except ValueError:
                messagebox.showerror("Invalid date", "Use YYYY-MM-DD for the date.", parent=self); return
        for date_key in ("order_date", "invoice_date", "expense_date", "quote_date", "received_date", "due_date"):
            if date_key in data and data[date_key]:
                try: date.fromisoformat(data[date_key])
                except ValueError:
                    messagebox.showerror("Invalid date", "Use YYYY-MM-DD for the date.", parent=self); return
        self.result = data
        self.destroy()

class SoftoraApp(tk.Tk):
    def __init__(self, default_module=None, standalone=False):
        super().__init__()
        self.standalone = standalone
        self.title(f"Softora {default_module}" if standalone else APP_NAME)
        self.geometry("1120x700")
        self.minsize(900, 580)
        self.configure(bg="#f4f7fc")
        self.db = connect()
        self.active_module = default_module or "Stockroom"
        self.search_var = tk.StringVar()
        self.style = ttk.Style(self)
        try: self.style.theme_use("clam")
        except tk.TclError: pass
        self.style.configure("Treeview", rowheight=29, font=("Segoe UI", 9), background="white", fieldbackground="white")
        self.style.configure("Treeview.Heading", font=("Segoe UI", 9, "bold"), background="#eaf0fa")
        self.style.configure("TButton", font=("Segoe UI", 9), padding=7)
        self.build_ui()
        self.load_records()
        self.protocol("WM_DELETE_WINDOW", self.close)

    def build_ui(self):
        header = tk.Frame(self, bg="#14233d", height=78)
        header.pack(fill="x")
        header.pack_propagate(False)
        tk.Label(header, text="softora.", bg="#14233d", fg="white", font=("Segoe UI", 22, "bold")).pack(side="left", padx=24)
        tk.Label(header, text=self.active_module.upper() if self.standalone else "BUSINESS SUITE", bg="#14233d", fg="#a9bce0", font=("Segoe UI", 9, "bold")).pack(side="left", padx=5, pady=(12, 0))
        tk.Label(header, text="Your records stay on this computer", bg="#14233d", fg="#c3cee0", font=("Segoe UI", 9)).pack(side="right", padx=24)
        body = ttk.Frame(self, padding=16)
        body.pack(fill="both", expand=True)
        sidebar = ttk.Frame(body, width=190)
        sidebar.pack(side="left", fill="y", padx=(0, 16))
        sidebar.pack_propagate(False)
        ttk.Label(sidebar, text="WORKSPACES", font=("Segoe UI", 9, "bold")).pack(anchor="w", pady=(6, 12))
        if self.standalone:
            ttk.Label(sidebar, text=self.active_module, font=("Segoe UI", 11, "bold")).pack(anchor="w", pady=4)
        else:
            for module in MODULES:
                ttk.Button(sidebar, text=module, command=lambda m=module: self.switch_module(m)).pack(fill="x", pady=4)
        ttk.Separator(sidebar).pack(fill="x", pady=16)
        ttk.Label(sidebar, text="QUICK HELP", font=("Segoe UI", 9, "bold")).pack(anchor="w", pady=(0, 8))
        ttk.Label(sidebar, text="Add records, edit them, search, or export a CSV backup.", wraplength=175).pack(anchor="w")
        main = ttk.Frame(body)
        main.pack(side="left", fill="both", expand=True)
        title_row = ttk.Frame(main)
        title_row.pack(fill="x", pady=(0, 10))
        self.heading = ttk.Label(title_row, text="Stockroom", font=("Segoe UI", 19, "bold"))
        self.heading.pack(side="left")
        ttk.Label(title_row, text="  •  Local desktop app", foreground="#71809a").pack(side="left", pady=(8, 0))
        toolbar = ttk.Frame(main)
        toolbar.pack(fill="x", pady=(0, 10))
        ttk.Button(toolbar, text="+ Add record", command=self.add_record).pack(side="left")
        ttk.Button(toolbar, text="Edit selected", command=self.edit_record).pack(side="left", padx=6)
        ttk.Button(toolbar, text="Delete selected", command=self.delete_record).pack(side="left")
        ttk.Button(toolbar, text="Export CSV", command=self.export_csv).pack(side="right")
        ttk.Label(toolbar, text="Search").pack(side="right", padx=(12, 6))
        search = ttk.Entry(toolbar, textvariable=self.search_var, width=24)
        search.pack(side="right")
        search.bind("<KeyRelease>", lambda _e: self.load_records())
        self.tree_frame = ttk.Frame(main)
        self.tree_frame.pack(fill="both", expand=True)
        self.tree = None
        self.summary = ttk.Label(main, text="", foreground="#64748b")
        self.summary.pack(anchor="w", pady=(10, 0))
        footer = ttk.Label(self, text=f"Softora Business Suite  •  Data file: {DB_PATH}", foreground="#8290a5", padding=(18, 7))
        footer.pack(fill="x")

    def switch_module(self, module):
        self.active_module = module
        self.heading.config(text=module)
        self.load_records()

    def load_records(self):
        if self.tree:
            self.tree.destroy()
        config = MODULES[self.active_module]
        columns = ["id"] + [field[0] for field in config["fields"]]
        self.tree = ttk.Treeview(self.tree_frame, columns=columns, show="headings")
        self.tree.heading("id", text="ID")
        self.tree.column("id", width=48, anchor="center")
        for key, label in config["fields"]:
            self.tree.heading(key, text=label)
            self.tree.column(key, width=max(110, min(190, len(label)*9)), anchor="w")
        yscroll = ttk.Scrollbar(self.tree_frame, orient="vertical", command=self.tree.yview)
        xscroll = ttk.Scrollbar(self.tree_frame, orient="horizontal", command=self.tree.xview)
        self.tree.configure(yscrollcommand=yscroll.set, xscrollcommand=xscroll.set)
        self.tree.grid(row=0, column=0, sticky="nsew")
        yscroll.grid(row=0, column=1, sticky="ns")
        xscroll.grid(row=1, column=0, sticky="ew")
        self.tree_frame.rowconfigure(0, weight=1)
        self.tree_frame.columnconfigure(0, weight=1)
        table = config["table"]
        query = f"SELECT id, {', '.join(k for k, _ in config['fields'])} FROM {table}"
        rows = self.db.execute(query + " ORDER BY id DESC").fetchall()
        term = self.search_var.get().strip().lower()
        shown = 0
        for row in rows:
            if term and term not in " ".join(str(x) for x in row).lower():
                continue
            self.tree.insert("", "end", values=row)
            shown += 1
        if self.active_module == "Daymark":
            sales = self.db.execute("SELECT COALESCE(SUM(amount),0) FROM daymark WHERE lower(entry_type)='sale'").fetchone()[0]
            expenses = self.db.execute("SELECT COALESCE(SUM(amount),0) FROM daymark WHERE lower(entry_type)='expense'").fetchone()[0]
            self.summary.config(text=f"Showing {shown} records   •   Total sales: ₹{sales:,.2f}   •   Total expenses: ₹{expenses:,.2f}   •   Difference: ₹{sales-expenses:,.2f}")
        elif self.active_module == "Stockroom":
            low = self.db.execute("SELECT COUNT(*) FROM stockroom WHERE quantity <= reorder_level").fetchone()[0]
            self.summary.config(text=f"Showing {shown} records   •   Items at or below low-stock level: {low}")
        elif self.active_module == "Duebook":
            due = self.db.execute("SELECT COALESCE(SUM(amount_due),0) FROM duebook").fetchone()[0]
            self.summary.config(text=f"Showing {shown} records   •   Total outstanding dues: ₹{due:,.2f}")
        else:
            self.summary.config(text=f"Showing {shown} records")

    def selected_id(self):
        selected = self.tree.selection()
        if not selected:
            messagebox.showinfo("Select a record", "Please select a row first.", parent=self)
            return None
        return int(self.tree.item(selected[0], "values")[0])

    def add_record(self):
        dialog = RecordDialog(self, self.active_module)
        self.wait_window(dialog)
        if dialog.result:
            config = MODULES[self.active_module]
            keys = [k for k, _ in config["fields"]]
            values = [dialog.result[k] for k in keys]
            marks = ",".join("?" for _ in keys)
            self.db.execute(f"INSERT INTO {config['table']} ({','.join(keys)}) VALUES ({marks})", values)
            self.db.commit()
            self.load_records()

    def edit_record(self):
        record_id = self.selected_id()
        if record_id is None: return
        config = MODULES[self.active_module]
        keys = [k for k, _ in config["fields"]]
        row = self.db.execute(f"SELECT {','.join(keys)} FROM {config['table']} WHERE id=?", (record_id,)).fetchone()
        dialog = RecordDialog(self, self.active_module, dict(zip(keys, row)))
        self.wait_window(dialog)
        if dialog.result:
            assignments = ",".join(f"{k}=?" for k in keys)
            self.db.execute(f"UPDATE {config['table']} SET {assignments} WHERE id=?", [dialog.result[k] for k in keys] + [record_id])
            self.db.commit()
            self.load_records()

    def delete_record(self):
        record_id = self.selected_id()
        if record_id is None: return
        if messagebox.askyesno("Delete record?", "This permanently deletes the selected record from this computer.", parent=self):
            config = MODULES[self.active_module]
            self.db.execute(f"DELETE FROM {config['table']} WHERE id=?", (record_id,))
            self.db.commit()
            self.load_records()

    def export_csv(self):
        config = MODULES[self.active_module]
        path = filedialog.asksaveasfilename(parent=self, defaultextension=".csv", filetypes=[("CSV files", "*.csv")], initialfile=config["table"] + "-export.csv")
        if not path: return
        keys = ["id"] + [k for k, _ in config["fields"]]
        rows = self.db.execute(f"SELECT {','.join(keys)} FROM {config['table']} ORDER BY id").fetchall()
        with open(path, "w", newline="", encoding="utf-8-sig") as handle:
            writer = csv.writer(handle)
            writer.writerow(["ID"] + [label for _, label in config["fields"]])
            writer.writerows(rows)
        messagebox.showinfo("Export complete", f"Saved {len(rows)} records to:\n{path}", parent=self)

    def close(self):
        self.db.close()
        self.destroy()

if __name__ == "__main__":
    SoftoraApp().mainloop()
