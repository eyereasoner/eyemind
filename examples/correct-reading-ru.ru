# A weather station corrects its published temperature from 19 to 18.
# One WHERE match supplies both the replacement and the previous reading.
# A second operation marks the reading corrected after seeing the new value.

PREFIX : <https://example.org/stations/>

# Apply the submitted correction to the matching current record.
DELETE { GRAPH :current { ?station :temperatureC ?old } }
INSERT {
  GRAPH :current { ?station :temperatureC ?new }
  GRAPH :history { ?station :previousTemperatureC ?old }
}
WHERE {
  GRAPH :current { ?station :temperatureC ?old }
  GRAPH :corrections { ?station :correctedTemperatureC ?new }
  FILTER(?old != ?new)
};

# The second operation checks that the correction is now in the current graph.
INSERT { GRAPH :current { ?station :status :corrected } }
WHERE {
  GRAPH :current { ?station :temperatureC ?new }
  GRAPH :corrections { ?station :correctedTemperatureC ?new }
}
