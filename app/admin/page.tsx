'use client';

import type React from 'react';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Package, Plus, Edit, Eye, Trash2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function AdminDashboard() {

	// Create Package State
	const [packageName, setPackageName] = useState('');
	const [createLoading, setCreateLoading] = useState(false);
	const [createMessage, setCreateMessage] = useState('');
	const [createdTrackingId, setCreatedTrackingId] = useState('');

	// Update Package State
	const [updateData, setUpdateData] = useState({
		id: '',
		comment: '',
		location: '',
		date: '',
		time: '',
	});
	const [updateLoading, setUpdateLoading] = useState(false);
	const [updateMessage, setUpdateMessage] = useState('');
	const [deletingId, setDeletingId] = useState<string | null>(null);

	// View Packages State
	const [packages, setPackages] = useState<
		Array<{
			id(id: any): void;
			name: string;
			trackingId: string;
		}>
	>([]);
	const [packagesLoading, setPackagesLoading] = useState(false);
	const [packagesError, setPackagesError] = useState('');

	// Create Package Function
	const handleCreatePackage = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!packageName.trim()) return;

		setCreateLoading(true);
		setCreateMessage('');
		setCreatedTrackingId('');

		try {
			const response = await fetch('/api/admin/create-package', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ name: packageName.trim() }),
			});

			const data = await response.json();

			if (response.ok) {
				setCreateMessage(data.message);
				setCreatedTrackingId(data.trackingId);
				setPackageName('');
				await fetchAllPackages(); // Refresh packages after creation
			} else {
				setCreateMessage(data.error || 'Failed to create package');
			}
		} catch (error) {
			setCreateMessage('Network error: Unable to create package');
		} finally {
			setCreateLoading(false);
		}
	};

	// Update Package Function
	const handleUpdatePackage = async (e: React.FormEvent) => {
		e.preventDefault();
		if (
			!updateData.id.trim() ||
			!updateData.comment.trim() ||
			!updateData.location.trim() ||
			!updateData.date ||
			!updateData.time
		) {
			setUpdateMessage('Please fill in all fields');
			return;
		}

		setUpdateLoading(true);
		setUpdateMessage('');

		try {
			// Combine date and time
			const combinedDateTime = `${updateData.date} ${updateData.time}`;

			const response = await fetch('/api/admin/update-package', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					id: updateData.id.trim(),
					comment: updateData.comment.trim(),
					location: updateData.location.trim(),
					date: combinedDateTime,
				}),
			});

			const data = await response.json();

			if (response.ok) {
				setUpdateMessage('Package details updated successfully');
				setUpdateData({
					id: '',
					comment: '',
					location: '',
					date: '',
					time: '',
				});
				await fetchAllPackages(); // Refresh packages after update
			} else {
				setUpdateMessage(data.error || 'Failed to update package');
			}
		} catch (error) {
			setUpdateMessage('Network error: Unable to update package');
		} finally {
			setUpdateLoading(false);
		}
	};

	// Fetch Packages Function
	const fetchAllPackages = async () => {
		setPackagesLoading(true);
		setPackagesError('');

		try {
			const response = await fetch('/api/admin/view-packages');
			const data = await response.json();

			if (response.ok) {
				setPackages(data);
			} else {
				setPackagesError(data.error || 'Failed to fetch packages');
			}
		} catch (error) {
			setPackagesError('Network error: Unable to fetch packages');
		} finally {
			setPackagesLoading(false);
		}
	};

	useEffect(() => {
		fetchAllPackages();
	}, []);

	const handleDelete = async (trackingId: string) => {
		try {
			setDeletingId(trackingId);
			const res = await fetch(
				`https://sodg-logistics.onrender.com/deletePackage`,
				{
					method: 'DELETE',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({ trackingId }), // ✅ fixed key
				}
			);

			if (!res.ok) {
				throw new Error('Failed to delete package');
			}

			const data = await res.json();
			console.log('Deleted:', data);

			// Option 1: Refresh page
			// window.location.reload();

			// Option 2: If using state, update it directly
			setPackages((prev) =>
				prev.filter((pkg) => pkg.trackingId !== trackingId)
			);
		} catch (error) {
			console.error('Error deleting package:', error);
			alert('Something went wrong. Please try again.');
		} finally {
			console.log('ok');
			console.log(trackingId);
			console.log(deletingId);
			setDeletingId(null);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-cyan-50 to-amber-50">
			<div className="container mx-auto px-4 py-8">
				{/* Header */}
				<div className="mb-8">
					<h1 className="text-4xl font-bold text-gray-900 mb-2">
						Admin Dashboard
					</h1>
					<p className="text-gray-600">
						Manage packages and track logistics operations
					</p>
				</div>

				{/* Admin Tabs */}
				<Tabs defaultValue="view" className="w-full">
					<TabsList className="grid w-full gap-1 grid-cols-3 mb-8">
						<TabsTrigger value="view" className="items-center gap-2">
							<Eye className="h-4 w-4" />
							View <span className="hidden md:block">Package</span>
						</TabsTrigger>
						<TabsTrigger value="create" className="items-center gap-2">
							<Plus className="h-4 w-4" />
							Create <span className="hidden md:block">Package</span>
						</TabsTrigger>
						<TabsTrigger value="update" className="items-center gap-2">
							<Edit className="h-4 w-4" />
							Update <span className="hidden md:block">Package</span>
						</TabsTrigger>
					</TabsList>

					{/* View All Packages Tab */}
					<TabsContent value="view">
						<Card>
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<Package className="h-5 w-5" />
									All Packages
								</CardTitle>
								<CardDescription>
									View and manage all packages in the system
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="flex justify-between items-center mb-6">
									<p className="text-sm text-gray-600">
										{packages.length} package{packages.length !== 1 ? 's' : ''}{' '}
										found
									</p>
									<Button
										onClick={fetchAllPackages}
										disabled={packagesLoading}
										variant="outline"
										size="sm"
									>
										{packagesLoading ? 'Refreshing...' : 'Refresh'}
									</Button>
								</div>

								{packagesError && (
									<Alert className="border-red-200 bg-red-50 mb-6">
										<AlertDescription className="text-red-800">
											{packagesError}
										</AlertDescription>
									</Alert>
								)}

								{packagesLoading ? (
									<div className="text-center py-12">
										<Package className="h-16 w-16 text-gray-400 mx-auto mb-4 animate-pulse" />
										<p className="text-gray-500 text-lg">Loading packages...</p>
									</div>
								) : packages.length === 0 ? (
									<div className="text-center py-12">
										<Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
										<p className="text-gray-500 text-lg">No packages found</p>
										<p className="text-gray-400 text-sm">
											Create a new package to get started
										</p>
									</div>
								) : (
									<div className="grid gap-4">
										{packages.map((pkg, index) => (
											<div
												key={index}
												className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow"
											>
												{deletingId === pkg.trackingId ? (
													<span className="text-gray-500">Deleting...</span> // spinner placeholder
												) : (
													<div className="flex sm:flex-row justify-between items-start sm:items-center gap-4 flex-wrap">
														{/* Package Info */}
														<div>
															<h3 className="font-semibold text-lg text-gray-900">
																{pkg.name}
															</h3>
															<p className="text-sm text-gray-600">
																Package Name
															</p>
														</div>

														{/* Tracking ID + Delete Icon */}
														<div className="flex  sm:flex-row items-start sm:items-center gap-3 sm:text-right  sm:w-auto sm:justify-end">
															<div>
																<p className="font-mono text-lg text-cyan-600 font-semibold">
																	{pkg.trackingId}
																</p>
																<p className="text-sm text-gray-600">
																	Tracking ID
																</p>
															</div>
															<button
																onClick={() => handleDelete(pkg.trackingId)}
																className="p-2 rounded-full bg-red-50 text-red-600 hover:bg-red-100 
                       focus:outline-none focus:ring-2 focus:ring-red-400 
                       transition-all duration-200"
																aria-label="Delete package"
															>
																<Trash2 size={18} />
															</button>
														</div>
													</div>
												)}
											</div>
										))}
									</div>
								)}
							</CardContent>
						</Card>
					</TabsContent>

					{/* Create Package Tab */}
					<TabsContent value="create">
						<Card>
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<Plus className="h-5 w-5" />
									Create New Package
								</CardTitle>
								<CardDescription>
									Add a new package to the logistics system
								</CardDescription>
							</CardHeader>
							<CardContent>
								<form onSubmit={handleCreatePackage} className="space-y-6">
									<div className="space-y-2">
										<Label
											htmlFor="packageName"
											className="text-sm font-medium"
										>
											Package Name
										</Label>
										<Input
											id="packageName"
											type="text"
											placeholder="Enter package name (e.g., rice, electronics, documents)"
											value={packageName}
											onChange={(e) => setPackageName(e.target.value)}
											className="w-full h-12 text-lg border-2 border-gray-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
											required
										/>
									</div>

									<Button
										type="submit"
										disabled={createLoading || !packageName.trim()}
										className="w-full bg-cyan-600 hover:bg-cyan-700"
									>
										{createLoading ? 'Creating Package...' : 'Create Package'}
									</Button>

									{/* Success/Error Messages */}
									{createMessage && (
										<Alert
											className={
												createdTrackingId
													? 'border-green-200 bg-green-50'
													: 'border-red-200 bg-red-50'
											}
										>
											<AlertDescription
												className={
													createdTrackingId ? 'text-green-800' : 'text-red-800'
												}
											>
												{createMessage}
												{createdTrackingId && (
													<div className="mt-2 p-3 bg-white rounded border">
														<strong>Tracking ID: </strong>
														<span className="font-mono text-lg text-cyan-600">
															{createdTrackingId}
														</span>
													</div>
												)}
											</AlertDescription>
										</Alert>
									)}
								</form>
							</CardContent>
						</Card>
					</TabsContent>

					{/* Update Package Tab */}
					<TabsContent value="update">
						<Card>
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<Edit className="h-5 w-5" />
									Update Package Details
								</CardTitle>
								<CardDescription>
									Add tracking information to existing packages
								</CardDescription>
							</CardHeader>
							<CardContent>
								<form onSubmit={handleUpdatePackage} className="space-y-6">
									<div className="space-y-2">
										<Label htmlFor="packageId" className="text-sm font-medium">
											Package ID / Tracking ID
										</Label>
										<Input
											id="packageId"
											type="text"
											placeholder="Enter package ID (e.g.2457965254165753-WD8B34)"
											value={updateData.id}
											onChange={(e) =>
												setUpdateData({ ...updateData, id: e.target.value })
											}
											className="w-full h-12 text-lg font-mono border-2 border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
											required
										/>
									</div>

									<div className="space-y-2">
										<Label htmlFor="comment" className="text-sm font-medium">
											Comment / Status
										</Label>
										<Textarea
											id="comment"
											placeholder="Enter status comment (e.g., Package arrived at sorting facility)"
											value={updateData.comment}
											onChange={(e) =>
												setUpdateData({
													...updateData,
													comment: e.target.value,
												})
											}
											className="w-full text-lg border-2 border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
											rows={4}
											required
										/>
									</div>

									<div className="space-y-2">
										<Label htmlFor="location" className="text-sm font-medium">
											Location
										</Label>
										<Input
											id="location"
											type="text"
											placeholder="Enter current location (e.g., New York, USA)"
											value={updateData.location}
											onChange={(e) =>
												setUpdateData({
													...updateData,
													location: e.target.value,
												})
											}
											className="w-full h-12 text-lg border-2 border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
											required
										/>
									</div>

									<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
										<div className="space-y-2">
											<Label htmlFor="date" className="text-sm font-medium">
												Date
											</Label>
											<Input
												id="date"
												type="date"
												value={updateData.date}
												onChange={(e) =>
													setUpdateData({ ...updateData, date: e.target.value })
												}
												className="w-full h-12 text-lg border-2 border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
												required
											/>
										</div>

										<div className="space-y-2">
											<Label htmlFor="time" className="text-sm font-medium">
												Time
											</Label>
											<Input
												id="time"
												type="time"
												value={updateData.time}
												onChange={(e) =>
													setUpdateData({ ...updateData, time: e.target.value })
												}
												className="w-full h-12 text-lg border-2 border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
												required
											/>
										</div>
									</div>

									<Button
										type="submit"
										disabled={updateLoading}
										className="w-full bg-amber-600 hover:bg-amber-700"
									>
										{updateLoading
											? 'Updating Package...'
											: 'Update Package Details'}
									</Button>

									{/* Success/Error Messages */}
									{updateMessage && (
										<Alert
											className={
												updateMessage.includes('successfully')
													? 'border-green-200 bg-green-50'
													: 'border-red-200 bg-red-50'
											}
										>
											<AlertDescription
												className={
													updateMessage.includes('successfully')
														? 'text-green-800'
														: 'text-red-800'
												}
											>
												{updateMessage}
											</AlertDescription>
										</Alert>
									)}
								</form>
							</CardContent>
						</Card>
					</TabsContent>
				</Tabs>
			</div>
		</div>
	);

  // Create Package State
  const [packageName, setPackageName] = useState("")
  const [createLoading, setCreateLoading] = useState(false)
  const [createMessage, setCreateMessage] = useState("")
  const [createdTrackingId, setCreatedTrackingId] = useState("")

  // Update Package State
  const [updateData, setUpdateData] = useState({
    id: "",
    comment: "",
    location: "",
    date: "",
    time: "",
  })
  const [updateLoading, setUpdateLoading] = useState(false)
  const [updateMessage, setUpdateMessage] = useState("")

  // View Packages State
  const [packages, setPackages] = useState<Array<{ name: string; trackingId: string }>>([])
  const [packagesLoading, setPackagesLoading] = useState(false)
  const [packagesError, setPackagesError] = useState("")

  // Create Package Function
  const handleCreatePackage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!packageName.trim()) return

    setCreateLoading(true)
    setCreateMessage("")
    setCreatedTrackingId("")

    try {
      const response = await fetch("/api/admin/create-package", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: packageName.trim() }),
      })

      const data = await response.json()

      if (response.ok) {
        setCreateMessage(data.message)
        setCreatedTrackingId(data.trackingId)
        setPackageName("")
        await fetchAllPackages() // Refresh packages after creation
      } else {
        setCreateMessage(data.error || "Failed to create package")
      }
    } catch (error) {
      setCreateMessage("Network error: Unable to create package")
    } finally {
      setCreateLoading(false)
    }
  }

  // Update Package Function
  const handleUpdatePackage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (
      !updateData.id.trim() ||
      !updateData.comment.trim() ||
      !updateData.location.trim() ||
      !updateData.date ||
      !updateData.time
    ) {
      setUpdateMessage("Please fill in all fields")
      return
    }

    setUpdateLoading(true)
    setUpdateMessage("")

    try {
      // Combine date and time
      const combinedDateTime = `${updateData.date} ${updateData.time}`

      const response = await fetch("/api/admin/update-package", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: updateData.id.trim(),
          comment: updateData.comment.trim(),
          location: updateData.location.trim(),
          date: combinedDateTime,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setUpdateMessage("Package details updated successfully")
        setUpdateData({
          id: "",
          comment: "",
          location: "",
          date: "",
          time: "",
        })
        await fetchAllPackages() 
      } else {
        setUpdateMessage(data.error || "Failed to update package")
      }
    } catch (error) {
      setUpdateMessage("Network error: Unable to update package")
    } finally {
      setUpdateLoading(false)
    }
  }

  // Fetch Packages Function
  const fetchAllPackages = async () => {
    setPackagesLoading(true)
    setPackagesError("")

    try {
      const response = await fetch("/api/admin/view-packages")
      const data = await response.json()

      if (response.ok) {
        setPackages(data)
      } else {
        setPackagesError(data.error || "Failed to fetch packages")
      }
    } catch (error) {
      setPackagesError("Network error: Unable to fetch packages")
    } finally {
      setPackagesLoading(false)
    }
  }

  useEffect(() => {
    fetchAllPackages()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-amber-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage packages and track logistics operations</p>
        </div>

        {/* Admin Tabs */}
        <Tabs defaultValue="view" className="w-full">
          <TabsList className="grid w-full gap-1 grid-cols-3 mb-8">
            <TabsTrigger value="view" className="items-center gap-2">
              <Eye className="h-4 w-4" />
              View <span className="hidden md:block" >Package</span>
            </TabsTrigger>
            <TabsTrigger value="create" className="items-center gap-2">
              <Plus className="h-4 w-4" />
              Create <span className="hidden md:block" >Package</span>
            </TabsTrigger>
            <TabsTrigger value="update" className="items-center gap-2">
              <Edit className="h-4 w-4" />
              Update <span className="hidden md:block" >Package</span>
            </TabsTrigger>
          </TabsList>

          {/* View All Packages Tab */}
          <TabsContent value="view">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  All Packages
                </CardTitle>
                <CardDescription>View and manage all packages in the system</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-6">
                  <p className="text-sm text-gray-600">
                    {packages.length} package{packages.length !== 1 ? "s" : ""} found
                  </p>
                  <Button onClick={fetchAllPackages} disabled={packagesLoading} variant="outline" size="sm">
                    {packagesLoading ? "Refreshing..." : "Refresh"}
                  </Button>
                </div>

                {packagesError && (
                  <Alert className="border-red-200 bg-red-50 mb-6">
                    <AlertDescription className="text-red-800">{packagesError}</AlertDescription>
                  </Alert>
                )}

                {packagesLoading ? (
                  <div className="text-center py-12">
                    <Package className="h-16 w-16 text-gray-400 mx-auto mb-4 animate-pulse" />
                    <p className="text-gray-500 text-lg">Loading packages...</p>
                  </div>
                ) : packages.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg">No packages found</p>
                    <p className="text-gray-400 text-sm">Create a new package to get started</p>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {packages.map((pkg, index) => (
                      <div
                        key={index}
                        className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <h3 className="font-semibold text-lg text-gray-900">{pkg.name}</h3>
                            <p className="text-sm text-gray-600">Package Name</p>
                          </div>
                          <div className="text-right">
                            <p className="font-mono text-lg text-cyan-600 font-semibold">{pkg.trackingId}</p>
                            <p className="text-sm text-gray-600">Tracking ID</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Create Package Tab */}
          <TabsContent value="create">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  Create New Package
                </CardTitle>
                <CardDescription>Add a new package to the logistics system</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreatePackage} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="packageName" className="text-sm font-medium">
                      Package Name
                    </Label>
                    <Input
                      id="packageName"
                      type="text"
                      placeholder="Enter package name (e.g., rice, electronics, documents)"
                      value={packageName}
                      onChange={(e) => setPackageName(e.target.value)}
                      className="w-full h-12 text-lg border-2 border-gray-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={createLoading || !packageName.trim()}
                    className="w-full bg-cyan-600 hover:bg-cyan-700"
                  >
                    {createLoading ? "Creating Package..." : "Create Package"}
                  </Button>

                  {/* Success/Error Messages */}
                  {createMessage && (
                    <Alert className={createdTrackingId ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}>
                      <AlertDescription className={createdTrackingId ? "text-green-800" : "text-red-800"}>
                        {createMessage}
                        {createdTrackingId && (
                          <div className="mt-2 p-3 bg-white rounded border">
                            <strong>Tracking ID: </strong>
                            <span className="font-mono text-lg text-cyan-600">{createdTrackingId}</span>
                          </div>
                        )}
                      </AlertDescription>
                    </Alert>
                  )}
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Update Package Tab */}
          <TabsContent value="update">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Edit className="h-5 w-5" />
                  Update Package Details
                </CardTitle>
                <CardDescription>Add tracking information to existing packages</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUpdatePackage} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="packageId" className="text-sm font-medium">
                      Package ID / Tracking ID
                    </Label>
                    <Input
                      id="packageId"
                      type="text"
                      placeholder="Enter package ID (e.g.2457965254165753-WD8B34)"
                      value={updateData.id}
                      onChange={(e) => setUpdateData({ ...updateData, id: e.target.value })}
                      className="w-full h-12 text-lg font-mono border-2 border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="comment" className="text-sm font-medium">
                      Comment / Status
                    </Label>
                    <Textarea
                      id="comment"
                      placeholder="Enter status comment (e.g., Package arrived at sorting facility)"
                      value={updateData.comment}
                      onChange={(e) => setUpdateData({ ...updateData, comment: e.target.value })}
                      className="w-full text-lg border-2 border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                      rows={4}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-sm font-medium">
                      Location
                    </Label>
                    <Input
                      id="location"
                      type="text"
                      placeholder="Enter current location (e.g., New York, USA)"
                      value={updateData.location}
                      onChange={(e) => setUpdateData({ ...updateData, location: e.target.value })}
                      className="w-full h-12 text-lg border-2 border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date" className="text-sm font-medium">
                        Date
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        value={updateData.date}
                        onChange={(e) => setUpdateData({ ...updateData, date: e.target.value })}
                        className="w-full h-12 text-lg border-2 border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="time" className="text-sm font-medium">
                        Time
                      </Label>
                      <Input
                        id="time"
                        type="time"
                        value={updateData.time}
                        onChange={(e) => setUpdateData({ ...updateData, time: e.target.value })}
                        className="w-full h-12 text-lg border-2 border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                        required
                      />
                    </div>
                  </div>

                  <Button type="submit" disabled={updateLoading} className="w-full bg-amber-600 hover:bg-amber-700">
                    {updateLoading ? "Updating Package..." : "Update Package Details"}
                  </Button>

                  {/* Success/Error Messages */}
                  {updateMessage && (
                    <Alert
                      className={
                        updateMessage.includes("successfully")
                          ? "border-green-200 bg-green-50"
                          : "border-red-200 bg-red-50"
                      }
                    >
                      <AlertDescription
                        className={updateMessage.includes("successfully") ? "text-green-800" : "text-red-800"}
                      >
                        {updateMessage}
                      </AlertDescription>
                    </Alert>
                  )}
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )

}
