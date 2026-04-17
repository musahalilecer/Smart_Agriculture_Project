class CityModel {
  constructor(id, name, regionId, observation) {
    this.id = id;
    this.name = name;
    this.regionId = regionId;
    this.observation = observation;
  }

  static fromJson(json) {
    // Backend'den gelen json: {id: 3, name: 'Istanbul', region_id: 1}
    return new CityModel(
      json.id,
      json.name,
      json.region_id, // json.region_id olarak geliyor
      json.observation || "Gözlem verisi yok",
    );
  }

  toJson() {
    return {
      id: this.id,
      name: this.name,
      region: this.region,
      observation: this.observation,
    };
  }
}

export default CityModel;
