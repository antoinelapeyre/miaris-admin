import { Route as AdminLoginRouteImport } from './routes/admin-login'
import { Route as AdminRouteImport } from './routes/admin'
import { Route as AdminIndexRouteImport } from './routes/admin/index'
import { Route as AdminRentalsRouteImport } from './routes/admin/rentals'
import { Route as AdminRentalsIdRouteImport } from './routes/admin/rentals/$id'
import { Route as AdminContractsRouteImport } from './routes/admin/contracts'
import { Route as AdminInvoicesRouteImport } from './routes/admin/invoices'
import { Route as AdminInventoryReportsRouteImport } from './routes/admin/inventory-reports'

const AdminLoginRoute = AdminLoginRouteImport.update({
  id: '/admin-login',
  path: '/admin-login',
  getParentRoute: () => rootRoute,
})

const AdminRoute = AdminRouteImport.update({
  id: '/admin',
  path: '/admin',
  getParentRoute: () => rootRoute,
})

const AdminIndexRoute = AdminIndexRouteImport.update({
  id: '/admin/',
  path: '/',
  getParentRoute: () => AdminRoute,
})

const AdminRentalsRoute = AdminRentalsRouteImport.update({
  id: '/admin/rentals',
  path: '/rentals',
  getParentRoute: () => AdminRoute,
})

const AdminRentalsIdRoute = AdminRentalsIdRouteImport.update({
  id: '/admin/rentals/$id',
  path: '/$id',
  getParentRoute: () => AdminRentalsRoute,
})

const AdminContractsRoute = AdminContractsRouteImport.update({
  id: '/admin/contracts',
  path: '/contracts',
  getParentRoute: () => AdminRoute,
})

const AdminInvoicesRoute = AdminInvoicesRouteImport.update({
  id: '/admin/invoices',
  path: '/invoices',
  getParentRoute: () => AdminRoute,
})

const AdminInventoryReportsRoute = AdminInventoryReportsRouteImport.update({
  id: '/admin/inventory-reports',
  path: '/inventory-reports',
  getParentRoute: () => AdminRoute,
})

const AdminRouteWithChildren = AdminRoute.addChildren([
  AdminIndexRoute,
  AdminRentalsRoute,
  AdminContractsRoute,
  AdminInvoicesRoute,
  AdminInventoryReportsRoute,
])

const rootRoute = new Route({
  getParentRoute: () => routeTree.root,
})

const routeTree = new RouteTree()
  .addChildren([
    AdminLoginRoute,
    AdminRouteWithChildren,
  ])

export { routeTree }

declare module '@tanstack/react-router' {
  interface FileRoutes {
    root: typeof rootRoute
  }
}