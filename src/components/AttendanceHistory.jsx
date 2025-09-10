import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MapPin, Clock, Camera, LogIn, LogOut } from "lucide-react";

const AttendanceHistory = ({ records }) => {
  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString([], { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (records.length === 0) {
    return (
      <Card className="p-6 bg-gradient-card shadow-soft">
        <div className="text-center text-muted-foreground">
          <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No attendance records yet</p>
          <p className="text-sm">Your check-ins and check-outs will appear here</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-card shadow-soft border-0">
      <div className="p-4 border-b">
        <h3 className="text-lg font-semibold">Recent Attendance</h3>
      </div>
      <ScrollArea className="h-96">
        <div className="p-4 space-y-3">
          {records.map((record) => (
            <div
              key={record.id}
              className="flex items-center gap-4 p-3 bg-background/60 rounded-lg shadow-soft hover:shadow-medium transition-shadow"
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                record.type === 'check-in' 
                  ? 'bg-success/20 text-success' 
                  : 'bg-primary/20 text-primary'
              }`}>
                {record.type === 'check-in' ? (
                  <LogIn className="w-5 h-5" />
                ) : (
                  <LogOut className="w-5 h-5" />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium capitalize">
                    {record.type.replace('-', ' ')}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {formatDate(record.timestamp)}
                  </span>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{formatTime(record.timestamp)}</span>
                  </div>
                  
                  {record.location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>Location recorded</span>
                    </div>
                  )}
                  
                  {record.photo && (
                    <div className="flex items-center gap-1">
                      <Camera className="w-3 h-3" />
                      <span>Photo taken</span>
                    </div>
                  )}
                </div>
              </div>
              
              {record.photo && (
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted">
                  <img 
                    src={record.photo} 
                    alt="Attendance photo"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </Card>
  );
};

export default AttendanceHistory;