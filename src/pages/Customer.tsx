import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AddIcon,
  Search02FreeIcons,
  Delete01Icon,
  Edit02Icon,
} from "@hugeicons/core-free-icons";

interface Customer {
  customer_id: number;
  first_name: string;
  last_name: string;
  email: string;
  active: number;
  create_date: string;
}

interface Rental {
  rental_id: number;
  rental_date: string;
  return_date: string | null;
  title: string;
  film_id: number;
  inventory_id: number;
  days_rented: number;
}

interface CustomerDetail extends Customer {
  address: string;
  address2?: string;
  district: string;
  postal_code: string;
  phone: string;
  city: string;
  country: string;
}

export default function Customer() {
  const [customers, setCustomers] = useState<Customer[]>();
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchBy, setSearchBy] = useState("first_name");
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerDetail>();
  const [rentals, setRentals] = useState<Rental[]>();
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isRentalDialogOpen, setIsRentalDialogOpen] = useState(false);

  async function fetchCustomers(pageNum = 1) {
    try {
      const res = await fetch(`/api/customers?page=${pageNum}&limit=${limit}`);
      const { data, total: t } = await res.json();
      setCustomers(data);
      setTotal(t);
      setPage(pageNum);
    } catch (err) {
      console.error(err);
    }
  }

  async function searchCustomers() {
    if (!searchTerm.trim()) return;
    try {
      const res = await fetch(
        `/api/customers/search/${searchBy}/${encodeURIComponent(searchTerm)}`,
      );
      const { data } = await res.json();
      setCustomers(data);
      setTotal(data.length);
      setPage(1);
    } catch (err) {
      console.error(err);
    }
  }

  async function fetchCustomerDetails(id: number) {
    try {
      const res = await fetch(`/api/customers/${id}`);
      const { data } = await res.json();
      setSelectedCustomer(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function fetchRentals(id: number) {
    try {
      const res = await fetch(`/api/customers/${id}/rentals`);
      const { data } = await res.json();
      setRentals(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleAddCustomer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: formData.get("first_name"),
          last_name: formData.get("last_name"),
          email: formData.get("email"),
          address_id: 1,
          store_id: 1,
        }),
      });
      if (res.ok) {
        setIsAddDialogOpen(false);
        fetchCustomers(page);
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function handleEditCustomer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editingCustomer) return;
    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch(`/api/customers/${editingCustomer.customer_id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: formData.get("first_name"),
          last_name: formData.get("last_name"),
          email: formData.get("email"),
          active: 1,
        }),
      });
      if (res.ok) {
        setIsEditDialogOpen(false);
        fetchCustomers(page);
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function handleDeleteCustomer(id: number) {
    try {
      const res = await fetch(`/api/customers/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchCustomers(page);
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function handleReturnRental(rentalId: number) {
    try {
      const res = await fetch(`/api/rentals/${rentalId}/return`, {
        method: "POST",
      });
      if (res.ok) {
        if (selectedCustomer) fetchRentals(selectedCustomer.customer_id);
      }
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="p-6 flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Customers</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <HugeiconsIcon icon={AddIcon} />
              Add Customer
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Customer</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddCustomer} className="flex flex-col gap-4">
              <Input name="first_name" placeholder="First Name" required />
              <Input name="last_name" placeholder="Last Name" required />
              <Input name="email" type="email" placeholder="Email" required />
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button type="submit">Create</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex gap-2">
        <select
          value={searchBy}
          onChange={(e) => setSearchBy(e.target.value)}
          className="px-3 py-2 border rounded-md text-sm"
        >
          <option value="first_name">First Name</option>
          <option value="last_name">Last Name</option>
          <option value="id">Customer ID</option>
        </select>
        <Input
          placeholder={`Search by ${searchBy}...`}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchCustomers()}
        />
        <Button onClick={searchCustomers} size="sm">
          <HugeiconsIcon icon={Search02FreeIcons} />
        </Button>
        {searchTerm && (
          <Button
            variant="outline"
            onClick={() => {
              setSearchTerm("");
              fetchCustomers(1);
            }}
          >
            Clear
          </Button>
        )}
      </div>

      <div className="border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-2 text-left">ID</th>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {!customers &&
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-t">
                  <td className="px-4 py-2">
                    <Skeleton className="h-4 w-12" />
                  </td>
                  <td className="px-4 py-2">
                    <Skeleton className="h-4 w-32" />
                  </td>
                  <td className="px-4 py-2">
                    <Skeleton className="h-4 w-40" />
                  </td>
                  <td className="px-4 py-2">
                    <Skeleton className="h-4 w-16" />
                  </td>
                  <td className="px-4 py-2">
                    <Skeleton className="h-4 w-20" />
                  </td>
                </tr>
              ))}
            {customers?.map((customer) => (
              <tr
                key={customer.customer_id}
                className="border-t hover:bg-muted"
              >
                <td className="px-4 py-2">{customer.customer_id}</td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => {
                      fetchCustomerDetails(customer.customer_id);
                      fetchRentals(customer.customer_id);
                      setIsRentalDialogOpen(true);
                    }}
                    className="text-primary underline"
                  >
                    {customer.first_name} {customer.last_name}
                  </button>
                </td>
                <td className="px-4 py-2 text-xs">{customer.email}</td>
                <td className="px-4 py-2">
                  <Badge variant={customer.active ? "default" : "secondary"}>
                    {customer.active ? "Active" : "Inactive"}
                  </Badge>
                </td>
                <td className="px-4 py-2 flex gap-2">
                  <Dialog
                    open={
                      isEditDialogOpen &&
                      editingCustomer?.customer_id === customer.customer_id
                    }
                    onOpenChange={(open) => {
                      if (open) setEditingCustomer(customer);
                      setIsEditDialogOpen(open);
                    }}
                  >
                    <DialogTrigger asChild>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setEditingCustomer(customer)}
                      >
                        <HugeiconsIcon icon={Edit02Icon} />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Edit Customer</DialogTitle>
                      </DialogHeader>
                      <form
                        onSubmit={handleEditCustomer}
                        className="flex flex-col gap-4"
                      >
                        <Input
                          name="first_name"
                          defaultValue={editingCustomer?.first_name}
                          required
                        />
                        <Input
                          name="last_name"
                          defaultValue={editingCustomer?.last_name}
                          required
                        />
                        <Input
                          name="email"
                          type="email"
                          defaultValue={editingCustomer?.email}
                          required
                        />
                        <DialogFooter>
                          <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                          </DialogClose>
                          <Button type="submit">Save</Button>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  </Dialog>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button size="sm" variant="destructive">
                        <HugeiconsIcon icon={Delete01Icon} />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Customer?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. {customer.first_name}{" "}
                          {customer.last_name} will be removed from the system.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() =>
                            handleDeleteCustomer(customer.customer_id)
                          }
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {total > 0 && (
        <div className="flex justify-center gap-2 items-center">
          <Button
            variant="outline"
            disabled={page === 1}
            onClick={() => fetchCustomers(page - 1)}
          >
            Previous
          </Button>
          <span className="text-sm">
            Page {page} of {Math.ceil(total / limit)}
          </span>
          <Button
            variant="outline"
            disabled={page >= Math.ceil(total / limit)}
            onClick={() => fetchCustomers(page + 1)}
          >
            Next
          </Button>
        </div>
      )}

      <Dialog open={isRentalDialogOpen} onOpenChange={setIsRentalDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {selectedCustomer?.first_name} {selectedCustomer?.last_name} -
              Details & Rentals
            </DialogTitle>
          </DialogHeader>

          {selectedCustomer && (
            <div className="grid grid-cols-2 gap-4 text-sm mb-4">
              <div>
                <p className="text-muted-foreground">Email</p>
                <p className="font-medium wrap-anywhere">
                  {selectedCustomer.email}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Phone</p>
                <p className="font-medium">{selectedCustomer.phone}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Address</p>
                <p className="font-medium">{selectedCustomer.address}</p>
              </div>
              <div>
                <p className="text-muted-foreground">City, Country</p>
                <p className="font-medium">
                  {selectedCustomer.city}, {selectedCustomer.country}
                </p>
              </div>
            </div>
          )}

          <div className="border-t pt-4">
            <h3 className="font-bold mb-2">Rental History</h3>
            <div className="flex flex-col gap-2 max-h-200 overflow-y-auto">
              {!rentals &&
                Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              {rentals?.length === 0 && (
                <p className="text-muted-foreground text-sm">No rentals</p>
              )}
              {rentals?.map((rental) => (
                <Card key={rental.rental_id} className="p-3 shrink-0">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{rental.title}</p>
                      <p className="text-xs text-muted-foreground">
                        Rented:{" "}
                        {new Date(rental.rental_date).toLocaleDateString()}{" "}
                        {rental.return_date
                          ? `• Returned: ${new Date(rental.return_date).toLocaleDateString()}`
                          : "• Still renting"}
                      </p>
                    </div>
                    {!rental.return_date && (
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button size="sm" className="shrink-0">
                            Return
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Return Rental?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Mark "{rental.title}" as returned by{" "}
                              {selectedCustomer?.first_name}{" "}
                              {selectedCustomer?.last_name}
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() =>
                                handleReturnRental(rental.rental_id)
                              }
                            >
                              Return
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
