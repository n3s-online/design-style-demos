import { useState } from 'react'
import { useDesignStyle } from '@/contexts/DesignStyleContext'
import { cn } from '@/lib/utils'
import { DemoSection } from '../DemoSection'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Label } from '../ui/label'
import { Checkbox } from '../ui/checkbox'
import { Switch } from '../ui/switch'
import { Tabs, TabsList, TabsContent } from '../ui/tabs'
import { StyledTabTrigger } from '../StyledTabTrigger'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '../ui/accordion'
import { Alert, AlertTitle, AlertDescription } from '../ui/alert'
import { Badge } from '../ui/badge'
import { Progress } from '../ui/progress'
import { Slider } from '../ui/slider'
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog'

/**
 * NinetiesWebsiteLayout Component
 *
 * A nostalgic throwback to the early web era featuring beveled buttons,
 * bright colors, and classic Web 1.0 aesthetics reminiscent of Geocities and early HTML pages.
 */
export function NinetiesWebsiteLayout() {
  const { currentStyle } = useDesignStyle()
  const [websiteProgress] = useState(67)
  const [resourceSlider, setResourceSlider] = useState(75)
  const [productUpdates, setProductUpdates] = useState(false)
  const [newsletter, setNewsletter] = useState(true)
  const [marketing, setMarketing] = useState(false)
  const [emailNotifications, setEmailNotifications] = useState(false)
  const [pushNotifications, setPushNotifications] = useState(true)
  const [smsAlerts, setSmsAlerts] = useState(false)

  return (
    <div className="w-full space-y-8">
      {/* 1. Welcome Card - Classic 90s Homepage Style */}
      <div className="space-y-6">
        <div className={cn(
          currentStyle.card.container,
          "relative overflow-hidden"
        )}>
          <div className="p-6 sm:p-8 text-center">
            {/* Animated GIF vibes with decorative corners */}
            <div className="absolute top-2 left-2 w-8 h-8 bg-palette-accent animate-pulse" />
            <div className="absolute top-2 right-2 w-8 h-8 bg-palette-secondary animate-pulse" />
            <div className="absolute bottom-2 left-2 w-8 h-8 bg-palette-secondary animate-pulse" />
            <div className="absolute bottom-2 right-2 w-8 h-8 bg-palette-accent animate-pulse" />

            <div className="relative">
              <h1 className={cn(
                currentStyle.card.title,
                "mb-4 text-2xl sm:text-3xl md:text-4xl animate-pulse"
              )}>
                ✨ Welcome to Acme Corp ✨
              </h1>
              <div className="inline-block px-4 py-1 mb-4 bg-palette-primary border-2 border-palette-border">
                <span className="font-bold text-sm text-palette-text">🌟 UNDER CONSTRUCTION 🌟</span>
              </div>
              <p className={cn(currentStyle.card.content, "text-center leading-relaxed")}>
                Your trusted partner in innovative business solutions. Explore our comprehensive dashboard to manage your projects, team, and resources all in one place.
              </p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <span className="text-xs font-bold text-palette-textSecondary">👁️ Visitor #</span>
                <div className="px-3 py-1 bg-black text-lime-400 font-mono text-sm border-2 border-palette-border">
                  001337
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Quick Actions - Beveled Button Grid */}
      <DemoSection title="⚡ QUICK ACTIONS ⚡">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button className={cn(
            currentStyle.button.base,
            currentStyle.button.primary,
            "text-base sm:text-lg py-4 h-auto"
          )}>
            🚀 Create New Project
          </Button>
          <Button className={cn(
            currentStyle.button.base,
            currentStyle.button.secondary,
            "text-base sm:text-lg py-4 h-auto"
          )}>
            📊 View Analytics
          </Button>
          <Button className={cn(
            currentStyle.button.base,
            currentStyle.button.outline,
            "text-base sm:text-lg py-4 h-auto"
          )}>
            👥 Team Settings
          </Button>
          <Button
            className={cn(
              currentStyle.button.base,
              currentStyle.button.primary,
              "text-base sm:text-lg py-4 h-auto opacity-60"
            )}
            disabled
          >
            📥 Export Report
          </Button>
        </div>
      </DemoSection>

      {/* 3. Contact Form - Classic Web Form */}
      <div className={cn(currentStyle.card.container, "p-6")}>
        <h2 className={cn(currentStyle.card.title, "mb-6 text-xl sm:text-2xl")}>
          📧 CONTACT US 📧
        </h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className={currentStyle.input.label}>Full Name:</Label>
            <Input
              type="text"
              placeholder="John Doe"
              className={currentStyle.input.base}
            />
          </div>
          <div className="space-y-2">
            <Label className={currentStyle.input.label}>Email Address:</Label>
            <Input
              type="email"
              placeholder="john@acmecorp.com"
              className={currentStyle.input.base}
            />
          </div>
          <div className="space-y-2">
            <Label className={currentStyle.input.label}>Company:</Label>
            <Input
              type="text"
              placeholder="Your Company Inc."
              className={currentStyle.input.base}
            />
          </div>
          <div className="space-y-2">
            <Label className={currentStyle.input.label}>Phone Number:</Label>
            <Input
              type="tel"
              placeholder="+1 (555) 123-4567"
              className={currentStyle.input.base}
            />
          </div>
          <div className="space-y-2">
            <Label className={currentStyle.input.label}>Message:</Label>
            <Textarea
              placeholder="Tell us about your project..."
              className={currentStyle.textarea.base}
              rows={4}
            />
          </div>
          <Button className={cn(
            currentStyle.button.base,
            currentStyle.button.primary,
            "w-full text-lg py-3"
          )}>
            📬 SUBMIT MESSAGE
          </Button>
        </div>
      </div>

      {/* 4. Account Preferences - Checkboxes and Switches */}
      <div className={cn(currentStyle.card.container, "p-6")}>
        <h2 className={cn(currentStyle.card.title, "mb-6 text-xl sm:text-2xl")}>
          ⚙️ ACCOUNT PREFERENCES ⚙️
        </h2>

        {/* Email Preferences */}
        <div className="mb-6">
          <h3 className="font-bold text-lg mb-4 text-palette-text">Email Preferences:</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <Checkbox
                className={currentStyle.checkbox.base}
                checked={productUpdates}
                onChange={(e) => setProductUpdates(e.target.checked)}
              />
              <span className={currentStyle.checkbox.label}>
                Send me product updates
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <Checkbox
                className={currentStyle.checkbox.base}
                checked={newsletter}
                onChange={(e) => setNewsletter(e.target.checked)}
              />
              <span className={currentStyle.checkbox.label}>
                Weekly newsletter
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <Checkbox
                className={currentStyle.checkbox.base}
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
              />
              <span className={currentStyle.checkbox.label}>
                Marketing communications
              </span>
            </label>
          </div>
        </div>

        {/* Notifications */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-palette-text">Notifications:</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-palette-background border-2 border-palette-border">
              <span className={currentStyle.checkbox.label}>
                Email Notifications
              </span>
              <Switch
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
              />
            </div>
            <div className="flex items-center justify-between p-3 bg-palette-background border-2 border-palette-border">
              <span className={currentStyle.checkbox.label}>
                Push Notifications
              </span>
              <Switch
                checked={pushNotifications}
                onChange={(e) => setPushNotifications(e.target.checked)}
              />
            </div>
            <div className="flex items-center justify-between p-3 bg-palette-background border-2 border-palette-border">
              <span className={currentStyle.checkbox.label}>
                SMS Alerts
              </span>
              <Switch
                checked={smsAlerts}
                onChange={(e) => setSmsAlerts(e.target.checked)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 5. Project Status - Badges and Progress */}
      <div className={cn(currentStyle.card.container, "p-6")}>
        <h2 className={cn(currentStyle.card.title, "mb-6 text-xl sm:text-2xl")}>
          📊 PROJECT STATUS 📊
        </h2>

        {/* Status Badges */}
        <div className="mb-6">
          <h3 className="font-bold text-lg mb-4 text-palette-text">Current Projects:</h3>
          <div className="flex flex-wrap gap-2">
            <Badge className={cn(currentStyle.badge.base, currentStyle.badge.success)}>
              ✅ Active
            </Badge>
            <Badge className={cn(currentStyle.badge.base, currentStyle.badge.warning)}>
              ⏳ In Review
            </Badge>
            <Badge className={cn(currentStyle.badge.base, currentStyle.badge.error)}>
              🚫 Blocked
            </Badge>
            <Badge className={cn(currentStyle.badge.base, "bg-blue-400 text-black border-blue-600")}>
              📋 Planning
            </Badge>
            <Badge className={cn(currentStyle.badge.base, "bg-purple-400 text-black border-purple-600")}>
              ✔️ Completed
            </Badge>
          </div>
        </div>

        {/* Progress Indicators */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="font-bold text-palette-text">🌐 Website Redesign</span>
              <span className="font-bold text-palette-text">{websiteProgress}%</span>
            </div>
            <Progress value={websiteProgress} className={currentStyle.progress.container} />
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="font-bold text-palette-text">👥 Team Resources</span>
              <span className="font-bold text-palette-text">{resourceSlider}%</span>
            </div>
            <Slider
              value={resourceSlider}
              onValueChange={setResourceSlider}
              max={100}
              className={currentStyle.slider.base}
            />
          </div>
        </div>
      </div>

      {/* 6. Dashboard Tabs */}
      <div className={cn(currentStyle.card.container, "p-6")}>
        <h2 className={cn(currentStyle.card.title, "mb-6 text-xl sm:text-2xl")}>
          📁 DASHBOARD 📁
        </h2>
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className={currentStyle.tabs.list}>
            <StyledTabTrigger value="overview">🏠 Overview</StyledTabTrigger>
            <StyledTabTrigger value="analytics">📈 Analytics</StyledTabTrigger>
            <StyledTabTrigger value="team">👥 Team</StyledTabTrigger>
            <StyledTabTrigger value="settings">⚙️ Settings</StyledTabTrigger>
          </TabsList>
          <TabsContent value="overview" className={currentStyle.tabs.content}>
            <p className={currentStyle.card.content}>
              Welcome to your dashboard overview. Here you'll find key metrics, recent activity, and important updates from your team and projects.
            </p>
          </TabsContent>
          <TabsContent value="analytics" className={currentStyle.tabs.content}>
            <p className={currentStyle.card.content}>
              Track your performance with detailed analytics. Monitor user engagement, conversion rates, and revenue growth across all your projects.
            </p>
          </TabsContent>
          <TabsContent value="team" className={currentStyle.tabs.content}>
            <p className={currentStyle.card.content}>
              Manage your team members, assign roles, and collaborate effectively. View team performance and resource allocation at a glance.
            </p>
          </TabsContent>
          <TabsContent value="settings" className={currentStyle.tabs.content}>
            <p className={currentStyle.card.content}>
              Configure your account preferences, security settings, billing information, and integration options all in one place.
            </p>
          </TabsContent>
        </Tabs>
      </div>

      {/* 7. FAQ Accordion */}
      <div className={cn(currentStyle.card.container, "p-6")}>
        <h2 className={cn(currentStyle.card.title, "mb-6 text-xl sm:text-2xl")}>
          ❓ FREQUENTLY ASKED QUESTIONS ❓
        </h2>
        <Accordion className="w-full">
          <AccordionItem value="item-1" className={currentStyle.accordion.item}>
            <AccordionTrigger className={currentStyle.accordion.trigger}>
              💼 What services does Acme Corp offer?
            </AccordionTrigger>
            <AccordionContent className={currentStyle.accordion.content}>
              Acme Corp provides comprehensive business solutions including project management, team collaboration tools, analytics platforms, and custom software development tailored to your needs.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2" className={currentStyle.accordion.item}>
            <AccordionTrigger className={currentStyle.accordion.trigger}>
              🚀 How do I get started?
            </AccordionTrigger>
            <AccordionContent className={currentStyle.accordion.content}>
              Getting started is easy! Simply create an account, choose your plan, and our onboarding team will guide you through the setup process. We offer personalized training sessions for all new clients.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3" className={currentStyle.accordion.item}>
            <AccordionTrigger className={currentStyle.accordion.trigger}>
              🆘 What support options are available?
            </AccordionTrigger>
            <AccordionContent className={currentStyle.accordion.content}>
              We offer 24/7 email support, live chat during business hours, and dedicated account managers for enterprise customers. Our comprehensive knowledge base and video tutorials are also available anytime.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4" className={currentStyle.accordion.item}>
            <AccordionTrigger className={currentStyle.accordion.trigger}>
              💳 Can I upgrade or downgrade my plan?
            </AccordionTrigger>
            <AccordionContent className={currentStyle.accordion.content}>
              Yes! You can change your plan at any time from your account settings. Upgrades take effect immediately, while downgrades will apply at the end of your current billing cycle.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* 8. System Notifications */}
      <DemoSection title="🔔 SYSTEM NOTIFICATIONS 🔔">
        <div className="space-y-4">
          <Alert className={cn(currentStyle.alert.base, "bg-blue-200 border-blue-600")}>
            <AlertTitle className={currentStyle.alert.title}>
              ℹ️ New Feature Available
            </AlertTitle>
            <AlertDescription className={currentStyle.alert.description}>
              Check out our new AI-powered analytics dashboard for deeper insights into your business metrics.
            </AlertDescription>
          </Alert>
          <Alert className={cn(currentStyle.alert.base, "bg-green-200 border-green-600")}>
            <AlertTitle className={currentStyle.alert.title}>
              ✅ Update Successful
            </AlertTitle>
            <AlertDescription className={currentStyle.alert.description}>
              Your profile has been updated successfully. All changes are now live.
            </AlertDescription>
          </Alert>
          <Alert className={cn(currentStyle.alert.base, "bg-yellow-200 border-yellow-600")}>
            <AlertTitle className={currentStyle.alert.title}>
              ⚠️ Action Required
            </AlertTitle>
            <AlertDescription className={currentStyle.alert.description}>
              Your payment method will expire soon. Please update your billing information.
            </AlertDescription>
          </Alert>
          <Alert className={cn(currentStyle.alert.base, "bg-red-200 border-red-600")}>
            <AlertTitle className={currentStyle.alert.title}>
              🚨 Service Disruption
            </AlertTitle>
            <AlertDescription className={currentStyle.alert.description}>
              We're experiencing higher than normal traffic. Some features may be temporarily unavailable.
            </AlertDescription>
          </Alert>
        </div>
      </DemoSection>

      {/* 9. Important Actions Dialog */}
      <div className={cn(currentStyle.card.container, "p-6")}>
        <h2 className={cn(currentStyle.card.title, "mb-6 text-xl sm:text-2xl")}>
          ⚠️ DANGEROUS ACTIONS ⚠️
        </h2>
        <Dialog>
          <DialogTrigger className={cn(
            currentStyle.button.base,
            currentStyle.button.primary,
            "w-full text-lg py-4",
            "bg-red-500 hover:bg-red-600"
          )}>
            🗑️ Delete Project
          </DialogTrigger>
          <DialogContent className={currentStyle.dialog.content}>
            <DialogHeader>
              <DialogTitle className={currentStyle.dialog.title}>
                ⚠️ Confirm Deletion ⚠️
              </DialogTitle>
              <DialogDescription className={currentStyle.dialog.description}>
                Are you sure you want to delete this project? This action cannot be undone and all associated data will be permanently removed.
              </DialogDescription>
            </DialogHeader>
            <div className="flex gap-4 mt-4">
              <Button className={cn(
                currentStyle.button.base,
                currentStyle.button.outline,
                "flex-1"
              )}>
                ❌ Cancel
              </Button>
              <Button className={cn(
                currentStyle.button.base,
                currentStyle.button.primary,
                "flex-1 bg-red-500"
              )}>
                ✔️ Confirm Delete
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* 10. Services Grid */}
      <div className={cn(currentStyle.card.container, "p-6")}>
        <h2 className={cn(currentStyle.card.title, "mb-6 text-xl sm:text-2xl")}>
          🌟 OUR SERVICES 🌟
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-palette-background border-2 border-palette-border">
            <h3 className="font-bold text-lg mb-2 text-palette-text text-center">☁️ Cloud Solutions</h3>
            <p className={cn(currentStyle.card.content, "text-sm")}>
              Scalable cloud infrastructure designed to grow with your business. Deploy, manage, and scale applications effortlessly.
            </p>
          </div>
          <div className="p-4 bg-palette-background border-2 border-palette-border">
            <h3 className="font-bold text-lg mb-2 text-palette-text text-center">📊 Data Analytics</h3>
            <p className={cn(currentStyle.card.content, "text-sm")}>
              Transform your data into actionable insights with our powerful analytics platform and visualization tools.
            </p>
          </div>
          <div className="p-4 bg-palette-background border-2 border-palette-border">
            <h3 className="font-bold text-lg mb-2 text-palette-text text-center">🔒 Security Services</h3>
            <p className={cn(currentStyle.card.content, "text-sm")}>
              Enterprise-grade security solutions to protect your business from modern cyber threats and vulnerabilities.
            </p>
          </div>
          <div className="p-4 bg-palette-background border-2 border-palette-border">
            <h3 className="font-bold text-lg mb-2 text-palette-text text-center">🤝 Team Collaboration</h3>
            <p className={cn(currentStyle.card.content, "text-sm")}>
              Streamline communication and boost productivity with integrated collaboration tools for distributed teams.
            </p>
          </div>
          <div className="p-4 bg-palette-background border-2 border-palette-border">
            <h3 className="font-bold text-lg mb-2 text-palette-text text-center">🔌 API Integration</h3>
            <p className={cn(currentStyle.card.content, "text-sm")}>
              Seamlessly connect with third-party services and build custom integrations with our robust API platform.
            </p>
          </div>
          <div className="p-4 bg-palette-background border-2 border-palette-border">
            <h3 className="font-bold text-lg mb-2 text-palette-text text-center">🆘 24/7 Support</h3>
            <p className={cn(currentStyle.card.content, "text-sm")}>
              Round-the-clock technical support from our expert team to keep your operations running smoothly.
            </p>
          </div>
        </div>
      </div>

      {/* Footer Banner - Classic 90s Style */}
      <div className={cn(
        "text-center p-4 border-2 border-palette-border bg-palette-primary",
        "shadow-[inset_-2px_-2px_4px_rgba(0,0,0,0.3),inset_2px_2px_4px_rgba(255,255,255,0.7)]"
      )}>
        <p className="font-bold text-palette-text">
          🌐 Best viewed in Netscape Navigator 4.0 or Internet Explorer 5.0 🌐
        </p>
        <p className="text-sm text-palette-text mt-2">
          © 1999 Acme Corp - All Rights Reserved - Webmaster: webmaster@acmecorp.com
        </p>
        <div className="flex items-center justify-center gap-2 mt-2">
          <img
            src="https://placehold.co/88x31/00ff00/000000?text=HTML+4.0"
            alt="HTML 4.0 Badge"
            className="border border-palette-border"
          />
          <img
            src="https://placehold.co/88x31/ff1493/ffffff?text=CSS+Powered"
            alt="CSS Badge"
            className="border border-palette-border"
          />
          <img
            src="https://placehold.co/88x31/00ffff/000000?text=Optimized"
            alt="Optimized Badge"
            className="border border-palette-border"
          />
        </div>
      </div>
    </div>
  )
}
