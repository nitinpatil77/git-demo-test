import { Card } from "@/components/ui/card";
import { Clock, Calendar, MapPin, CheckCircle } from "lucide-react";

const StatusCard = ({ records }) => {
  const today = new Date();
  const todayRecords = records.filter(record => 
    record.timestamp.toDateString() === today.toDateString()
  );

  const lastCheckIn = todayRecords
    .filter(r => r.type === 'check-in')
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())[0];

  const lastCheckOut = todayRecords
    .filter(r => r.type === 'check-out')
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())[0];

  const currentStatus = () => {
    if (!lastCheckIn) return 'Not checked in today';
    if (!lastCheckOut) return 'Currently working';
    if (lastCheckIn.timestamp > lastCheckOut.timestamp) return 'Currently working';
    return 'Work completed for today';
  };

  const workingHours = () => {
    if (!lastCheckIn || !lastCheckOut || lastCheckIn.timestamp > lastCheckOut.timestamp) {
      return null;
    }
    
    const diff = lastCheckOut.timestamp.getTime() - lastCheckIn.timestamp.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours}h ${minutes}m`;
  };

  const status = currentStatus();
  const hours = workingHours();
  const isWorking = status === 'Currently working';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card className="p-6 bg-gradient-card shadow-medium border-0">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
            isWorking ? 'bg-success/20 text-success' : 'bg-primary/20 text-primary'
          }`}>
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Current Status</h3>
            <p className={`text-sm ${isWorking ? 'text-success font-medium' : 'text-muted-foreground'}`}>
              {status}
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-gradient-card shadow-medium border-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-accent/20 text-accent flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Today's Hours</h3>
            <p className="text-sm text-muted-foreground">
              {hours || 'No complete session yet'}
            </p>
          </div>
        </div>
      </Card>

      {lastCheckIn && (
        <Card className="p-6 bg-gradient-card shadow-medium border-0 md:col-span-2">
          <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Today's Activity
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-success/10 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-success/20 text-success flex items-center justify-center">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">Check-in</p>
                  <p className="text-xs text-muted-foreground">
                    {lastCheckIn.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>

              {lastCheckOut && lastCheckOut.timestamp > lastCheckIn.timestamp && (
                <div className="flex items-center gap-3 p-3 bg-primary/10 rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Check-out</p>
                    <p className="text-xs text-muted-foreground">
                      {lastCheckOut.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {lastCheckIn.location && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>
                  Location: {lastCheckIn.location.latitude.toFixed(4)}, {lastCheckIn.location.longitude.toFixed(4)}
                </span>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
};

export default StatusCard;